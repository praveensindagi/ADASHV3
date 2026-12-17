import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { COL, bad, str, emailOk, logChange, modelByEmail, requirePortal } from "@/lib/museServer";
import { latestMood } from "@/lib/musePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST { email, shootId, v, answer: "approved" | "change", note }
// She can only answer a shoot she is called to, that is published, and only the newest mood board version.
export async function POST(request) {
  try {
    requirePortal(request);
    const b = await readJson(request);
    const email = str(b.email, 200).toLowerCase();
    if (!emailOk(email)) throw bad("Email is needed.");
    const m = await modelByEmail(email);
    if (!m) throw new CheckoutError(404, "No Muse record for this email.", "unknown");
    const ref = COL.shoots().doc(String(b.shootId || ""));
    const answer = b.answer === "approved" ? "approved" : b.answer === "change" ? "change" : "";
    if (!answer) throw bad("Choose approve or ask for a change.");
    const note = str(b.note, 400);
    if (answer === "change" && note.length < 3) throw bad("Tell the studio what to change.");
    await (await import("@/lib/firebaseAdmin")).adminDb().runTransaction(async (t) => {
      const s = await t.get(ref);
      const d = s.exists ? s.data() : null;
      if (!d || !d.published || !(d.calledIds || []).includes(m.id)) throw new CheckoutError(404, "That shoot was not found.", "unknown");
      if (d.shotAt) throw bad("This shoot is already done.");
      const l = latestMood(d);
      if (!l || Number(b.v) !== l.v) throw bad("The studio has a newer mood board. Please look at that one.");
      t.update(ref, { [`answers.${m.id}`]: { v: l.v, answer, note, at: Date.now() } });
    });
    await logChange(`portal:${email}`, `Mood board ${answer === "approved" ? "approved" : "change asked"}`, null, { shoot: ref.id, v: Number(b.v) });
    return json({ ok: true });
  } catch (e) { return errorResponse(e, "muse-answer"); }
}
