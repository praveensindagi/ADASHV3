import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { COL, bad, str, logChange, requirePortal } from "@/lib/museServer";
import { sendEmail } from "@/lib/emailer";
import { joinedEmail } from "@/lib/circleEmails";
import { CC, inviteByToken, inviteView, accountView } from "@/lib/circleServer";
import { isMuseRole, inviteStatus, canOpen, canAgree, canSign, canCreateAccount, hashPassword, passwordProblem, usernameProblem, normUsername } from "@/lib/circlePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const gone = () => new CheckoutError(404, "This link is not valid.", "unknown");

// GET ?token=  the portal opens the invitation page. The first look is recorded.
export async function GET(request) {
  try {
    requirePortal(request);
    const inv = await inviteByToken(new URL(request.url).searchParams.get("token"));
    if (!inv) throw gone();
    const now = Date.now();
    if (canOpen(inv, now) && !inv.openedAt) { await CC.invites().doc(inv.id).update({ openedAt: now }); inv.openedAt = now; }
    return json({ invite: inviteView(inv, inviteStatus(inv, now)) });
  } catch (e) { return errorResponse(e, "circle-invite"); }
}

// POST { token, op: agree | decline | sign | account }
export async function POST(request) {
  try {
    requirePortal(request);
    const b = await readJson(request);
    const inv = await inviteByToken(b.token);
    if (!inv) throw gone();
    const now = Date.now();
    const ref = CC.invites().doc(inv.id);
    const who = `invite:${inv.email}`;

    switch (b.op) {
      case "agree": {
        if (!canAgree(inv, now)) throw bad("This invitation can no longer be used.");
        await ref.update({ agreedAt: inv.agreedAt || now, openedAt: inv.openedAt || now });
        return json({ ok: true });
      }
      case "decline": {
        if (!canAgree(inv, now)) throw bad("This invitation can no longer be used.");
        await ref.update({ declinedAt: now });
        await logChange(who, `Circle invitation declined: ${inv.name}`, null, { role: inv.role });
        return json({ ok: true });
      }
      case "sign": {
        if (!canSign(inv, now)) throw bad("Read how it works and agree first.");
        const typed = str(b.typedName, 80);
        const fp = str(b.fingerprint, 80), version = str(b.version, 20);
        if (typed.length < 2) throw bad("Type your full name to sign.");
        if (!/^[0-9a-f]{64}$/.test(fp) || !version) throw bad("The agreement could not be recorded. Try again.");
        const rec = { subjectId: inv.subjectId, email: inv.email, role: inv.role, typedName: typed, fingerprint: fp, version, at: now };
        await COL.agreements().add(rec);
        if (isMuseRole(inv.role)) await COL.models().doc(inv.subjectId).update({ agreementAt: new Date(now).toISOString(), agreementVersion: version });
        else await CC.crew().doc(inv.subjectId).update({ agreementAt: new Date(now).toISOString(), agreementVersion: version });
        await ref.update({ signedAt: now });
        await logChange(who, `Agreement signed: ${inv.name}`, null, { role: inv.role, version });
        return json({ ok: true });
      }
      case "account": {
        if (!canCreateAccount(inv, now)) throw bad("Sign the agreement first.");
        const username = normUsername(b.username);
        const p1 = usernameProblem(username); if (p1) throw bad(p1);
        const p2 = passwordProblem(b.password); if (p2) throw bad(p2);
        const taken = await CC.accounts().where("username", "==", username).limit(1).get();
        if (!taken.empty) throw bad("That username is taken.");
        const had = await CC.accounts().where("email", "==", inv.email).limit(1).get();
        if (!had.empty) throw bad("This email already has a sign-in.");
        const aref = CC.accounts().doc();
        await aref.set({ email: inv.email, username, name: inv.name, role: inv.role, passwordHash: hashPassword(b.password), status: "active", createdAt: now, lastLoginAt: now, subjectId: inv.subjectId });
        if (isMuseRole(inv.role)) {
          const m = (await COL.models().doc(inv.subjectId).get()).data() || {};
          await COL.models().doc(inv.subjectId).update({ status: m.status === "paused" ? "paused" : "active", joinedAt: now, "profile.fullName": (m.profile || {}).fullName || inv.name });
        } else await CC.crew().doc(inv.subjectId).update({ status: "active", joinedAt: now });
        await ref.update({ joinedAt: now, accountId: aref.id });
        await logChange(who, `Joined Circle: ${inv.name}`, null, { role: inv.role });
        sendEmail({ to: inv.email, ...joinedEmail({ name: inv.name, role: inv.role, username }) }).catch(() => {});   // a courtesy; never blocks joining
        return json({ ok: true, account: accountView({ id: aref.id, email: inv.email, username, name: inv.name, role: inv.role, subjectId: inv.subjectId }) });
      }
      default: throw bad("Unknown step.");
    }
  } catch (e) { return errorResponse(e, "circle-invite"); }
}
