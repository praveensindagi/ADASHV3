import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { sendEmail } from "@/lib/emailer";
import { crewAssignedEmail, crewPaidEmail } from "@/lib/circleEmails";
import { COL, bad, str, logChange, docs } from "@/lib/museServer";
import { CC, inviteLink, inviteEmail } from "@/lib/circleServer";
import { isMuseRole, newToken, hashToken, inviteStatus, validateInvite } from "@/lib/circlePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const strip = ({ tokenHash, ...r }, now) => ({ ...r, status: inviteStatus(r, now) });

export async function GET(request) {
  try {
    await requireStaff(request);
    const now = Date.now();
    const [inv, crew] = await Promise.all([CC.invites().orderBy("createdAt", "desc").limit(200).get(), CC.crew().get()]);
    return json({ now, invites: docs(inv).map((i) => strip(i, now)), crew: docs(crew).map(({ bank, ...c }) => c).sort((a, b) => (a.name || "").localeCompare(b.name || "")) });
  } catch (e) { return errorResponse(e, "admin-circle"); }
}

async function send(inv, token, days) {
  const link = inviteLink(token);
  const r = await sendEmail({ to: inv.email, ...inviteEmail({ name: inv.name, role: inv.role, link, days, message: inv.message }) });
  await CC.invites().doc(inv.id).update({ lastSentAt: Date.now(), sendStatus: r.status });
  return { link, sendStatus: r.status };
}

// POST { action }: invite | resend | revoke | setCrewStatus | assignCrew | markCrewPaid
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const by = staff.email || staff.uid;
    const b = await readJson(request);
    const now = Date.now();

    switch (b.action) {
      case "invite": {
        const v = validateInvite(b, now);
        if (!v.ok) throw bad(v.error);
        const { name, email, role, days, message, expiresAt } = v.value;
        // One live invitation per email: an earlier open one is taken back.
        const same = await CC.invites().where("email", "==", email).get();
        if (same.docs.some((d) => inviteStatus(d.data(), now) === "joined")) throw bad("This person has already joined.");
        for (const d of same.docs) if (["sent", "opened", "agreed", "signed"].includes(inviteStatus(d.data(), now))) await d.ref.update({ revokedAt: now, revokedBy: by });
        let subjectId = "";
        if (isMuseRole(role)) {
          const q = await COL.models().where("email", "==", email).limit(1).get();
          if (q.empty) {
            const ref = COL.models().doc();
            await ref.set({ name, email, code: "", status: "invited", shareBp: 0, fromMonth: "", ambassador: role === "brand_ambassador", createdAt: now, updatedAt: now, updatedBy: by });
            subjectId = ref.id;
          } else { subjectId = q.docs[0].id; if (role === "brand_ambassador") await q.docs[0].ref.update({ ambassador: true }); }
        } else {
          const q = await CC.crew().where("email", "==", email).limit(1).get();
          if (q.empty) {
            const ref = CC.crew().doc();
            await ref.set({ name, email, role, status: "invited", createdAt: now, profile: {} });
            subjectId = ref.id;
          } else subjectId = q.docs[0].id;
        }
        const token = newToken();
        const ref = CC.invites().doc();
        const rec = { name, email, role, message, tokenHash: hashToken(token), createdAt: now, createdBy: by, expiresAt, subjectId, days };
        await ref.set(rec);
        const out = await send({ id: ref.id, ...rec }, token, days);
        await logChange(by, `Circle invitation: ${name}`, null, { role, email, days, email_status: out.sendStatus });
        return json({ ok: true, id: ref.id, ...out });
      }

      case "resend": {
        const ref = CC.invites().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "Invitation not found.", "unknown");
        const cur = s.data();
        if (["joined", "declined", "revoked"].includes(inviteStatus(cur, now)) && !b.fresh) throw bad("This invitation is closed. Send a new one.");
        if (cur.joinedAt) throw bad("This person has already joined.");
        const days = [3, 7, 14].includes(Number(b.days)) ? Number(b.days) : cur.days || 7;
        const token = newToken();
        // A new link replaces the old one, and the steps start again.
        await ref.update({ tokenHash: hashToken(token), expiresAt: now + days * 86_400_000, days, openedAt: 0, agreedAt: 0, signedAt: 0, declinedAt: 0, revokedAt: 0 });
        const out = await send({ id: ref.id, ...cur }, token, days);
        await logChange(by, `Circle invitation resent: ${cur.name}`, null, { days });
        return json({ ok: true, ...out });
      }

      case "revoke": {
        const ref = CC.invites().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "Invitation not found.", "unknown");
        if (s.data().joinedAt) throw bad("She has already joined. Pause her instead.");
        await ref.update({ revokedAt: now, revokedBy: by });
        await logChange(by, `Circle invitation taken back: ${s.data().name}`, null, { id: ref.id });
        return json({ ok: true });
      }

      case "setCrewStatus": {
        const status = ["active", "paused"].includes(b.status) ? b.status : "";
        if (!status) throw bad("Choose active or paused.");
        const ref = CC.crew().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "Not found.", "unknown");
        await ref.update({ status });
        await logChange(by, `Crew ${status}: ${s.data().name}`, { status: s.data().status }, { status });
        return json({ ok: true });
      }

      // The crew on one shoot, each with the fee agreed for that day (whole rupees in, paise stored).
      case "assignCrew": {
        const ref = COL.shoots().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "That shoot was not found.", "unknown");
        const cur = s.data().crew || [];
        const list = (Array.isArray(b.crew) ? b.crew : []).slice(0, 12);
        const crew = [];
        for (const c of list) {
          const cs = await CC.crew().doc(String(c.id || "")).get();
          if (!cs.exists) throw bad("One of the crew was not found.");
          const d = cs.data();
          if (d.status !== "active") throw bad(`${d.name} has not joined yet or is paused.`);
          const blank = c.feeRupees === "" || c.feeRupees == null;
          const rupees = blank ? (d.role === "makeup_artist" ? 5000 : NaN) : Number(c.feeRupees);   // a makeup artist is ₹5,000 a session unless the studio writes otherwise
          if (!Number.isFinite(rupees) || rupees < 0 || rupees > 1_000_000) throw bad(`Write a fee for ${d.name}.`);
          const old = cur.find((x) => x.id === cs.id) || {};
          crew.push({ id: cs.id, name: d.name, role: d.role, feePaise: Math.round(rupees * 100), paidAt: old.paidAt || 0, paidRef: old.paidRef || "" });
        }
        if (cur.some((x) => x.paidAt && !crew.find((y) => y.id === x.id))) throw bad("Someone already paid cannot be taken off.");
        await ref.update({ crew });
        // Tell anyone newly added. A courtesy: a failed email never blocks the change.
        const sd = s.data();
        for (const c of crew.filter((x) => !cur.some((o) => o.id === x.id))) {
          const em = (await CC.crew().doc(c.id).get()).data()?.email;
          if (em) sendEmail({ to: em, ...crewAssignedEmail({ name: c.name, shoot: sd, feePaise: c.feePaise }) }).catch(() => {});
        }
        await logChange(by, `Crew on shoot: ${s.data().title}`, cur.map((x) => [x.name, x.feePaise]), crew.map((x) => [x.name, x.feePaise]));
        return json({ ok: true });
      }

      case "markCrewPaid": {
        const reference = str(b.reference, 60);
        if (reference.length < 4) throw bad("Write the bank reference.");
        const ref = COL.shoots().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "That shoot was not found.", "unknown");
        const d = s.data();
        if (!d.shotAt) throw bad("Mark the shoot as shot first.");
        const crew = d.crew || [];
        const i = crew.findIndex((x) => x.id === String(b.crewId || ""));
        if (i < 0) throw bad("That person is not on this shoot.");
        if (crew[i].paidAt) throw bad("Already marked paid.");
        crew[i] = { ...crew[i], paidAt: now, paidRef: reference };
        await ref.update({ crew });
        await logChange(by, `Crew paid: ${crew[i].name}`, null, { shoot: ref.id, reference, paise: crew[i].feePaise });
        const em = (await CC.crew().doc(crew[i].id).get()).data()?.email;
        if (em) sendEmail({ to: em, ...crewPaidEmail({ name: crew[i].name, shoot: d, feePaise: crew[i].feePaise, reference }) }).catch(() => {});
        return json({ ok: true });
      }

      default: throw bad("Unknown action.");
    }
  } catch (e) { return errorResponse(e, "admin-circle"); }
}
