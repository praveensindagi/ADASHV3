import { adminDb } from "@/lib/firebaseAdmin";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { COL, bad, str, emailOk, logChange, modelByEmail, memberView, requirePortal } from "@/lib/museServer";
import { nextMonth, maskAccount } from "@/lib/musePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The member portal talks to this route with a shared secret (MUSE_PORTAL_TOKEN), never with a staff login.
// A member only ever gets her own record, looked up by the email she signed in with.

// GET ?email=  her view: earnings lines, shoots she is called to, checklist.
export async function GET(request) {
  try {
    requirePortal(request);
    const email = new URL(request.url).searchParams.get("email") || "";
    const m = await modelByEmail(email);
    if (!m) return json({ found: false });
    return json(await memberView(m));
  } catch (e) { return errorResponse(e, "muse-member"); }
}

const ifscOk = (v) => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v);
const acctOk = (v) => /^\d{9,18}$/.test(v);
const panOk = (v) => /^[A-Z]{5}\d{4}[A-Z]$/.test(v);

// POST { email, op, ... }  op: join | profile | sign | bank
export async function POST(request) {
  try {
    requirePortal(request);
    const b = await readJson(request);
    const email = str(b.email, 200).toLowerCase();
    if (!emailOk(email)) throw bad("Email is needed.");
    let m = await modelByEmail(email);
    const who = `portal:${email}`;

    if (b.op === "join") {
      // She redeemed her invitation in the portal. If the studio had already added her, link her; otherwise add her with no share yet.
      const name = str(b.name, 80);
      if (!m) {
        const ref = COL.models().doc();
        await ref.set({ name, email, code: "", status: "active", shareBp: 0, fromMonth: "", createdAt: Date.now(), joinedAt: Date.now(), profile: { fullName: name } });
        await logChange(who, `Model joined: ${name}`, null, { email, share: 0 });
        m = { id: ref.id, name, email };
      } else {
        await COL.models().doc(m.id).update({ status: m.status === "paused" ? "paused" : "active", joinedAt: Date.now(), "profile.fullName": (m.profile || {}).fullName || name });
        await logChange(who, `Model joined: ${m.name}`, null, { email });
      }
      return json({ ok: true });
    }
    if (!m) throw new CheckoutError(404, "No Muse record for this email yet.", "unknown");
    const ref = COL.models().doc(m.id);

    if (b.op === "profile") {
      const p = b.profile && typeof b.profile === "object" ? b.profile : {};
      const me = p.measurements && typeof p.measurements === "object" ? p.measurements : {};
      const n = (v) => { const x = Number(v); return Number.isFinite(x) && x > 0 && x < 400 ? Math.round(x * 10) / 10 : 0; };
      const patch = {
        "profile.fullName": str(p.fullName, 80), "profile.dob": /^\d{4}-\d{2}-\d{2}$/.test(p.dob || "") ? p.dob : "",
        "profile.skinTone": Math.max(0, Math.min(10, Math.round(Number(p.skinTone) || 0))), "profile.undertone": ["warm", "cool", "neutral", ""].includes(p.undertone) ? p.undertone : "",
        "profile.notes": str(p.notes, 300),
        "profile.measurements": { height: n(me.height), bust: n(me.bust), waist: n(me.waist), hips: n(me.hips), dress: str(me.dress, 10), shoe: str(me.shoe, 6) },
        "profile.updatedAt": Date.now(),
      };
      await ref.update(patch);
      await logChange(who, "Profile updated by her", null, { model: m.id });
      return json({ ok: true });
    }

    if (b.op === "sign") {
      const typed = str(b.typedName, 80), version = str(b.version, 20), fingerprint = str(b.fingerprint, 100);
      if (typed.length < 3 || !version || !/^[0-9a-f]{64}$/.test(fingerprint)) throw bad("The agreement could not be saved.");
      if (m.agreementAt) throw bad("The agreement is already signed.");
      const at = Date.now();
      const now = new Date(at).toISOString();
      const a = COL.agreements().doc();
      await a.set({ modelId: m.id, email, typedName: typed, version, fingerprint, at, ip: str(b.ip, 60), agent: str(b.agent, 200) });
      // She joins the pool from the month after she signs.
      await ref.update({ agreementAt: now, agreementVersion: version, agreementId: a.id, fromMonth: m.fromMonth || nextMonth(now.slice(0, 7)) });
      await logChange(who, "Agreement signed", null, { model: m.id, version, fingerprint });
      return json({ ok: true });
    }

    if (b.op === "bank") {
      const holder = str(b.holder, 80), account = str(b.account, 30).replace(/\s/g, ""), ifsc = str(b.ifsc, 20).toUpperCase(), pan = str(b.pan, 12).toUpperCase();
      if (holder.length < 3) throw bad("Write the account holder name.");
      if (!acctOk(account)) throw bad("The account number should be 9 to 18 digits.");
      if (!ifscOk(ifsc)) throw bad("That IFSC does not look right.");
      if (pan && !panOk(pan)) throw bad("That PAN does not look right.");
      await COL.bank().doc(m.id).set({ holder, account, ifsc, pan, updatedAt: Date.now() });
      await ref.update({ bank: { holder, last4: maskAccount(account).slice(-4), ifsc }, panLast4: pan ? pan.slice(-4) : "", idChecked: false });
      await logChange(who, "Bank details saved by her", null, { model: m.id, last4: account.slice(-4) });
      return json({ ok: true });
    }
    throw bad("Unknown request.");
  } catch (e) { return errorResponse(e, "muse-member"); }
}
