import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { bad, str, requirePortal } from "@/lib/museServer";
import { CC, accountView } from "@/lib/circleServer";
import { verifyPassword, hashPassword, passwordProblem, normUsername } from "@/lib/circlePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bad401 = () => new CheckoutError(401, "That email, username or password is not right.", "unauthenticated");

// GET ?id=  one account, for the portal to refresh a session.
export async function GET(request) {
  try {
    requirePortal(request);
    const id = new URL(request.url).searchParams.get("id") || "";
    if (!id) throw bad("Missing id.");
    const s = await CC.accounts().doc(id).get();
    if (!s.exists || s.data().status !== "active") return json({ found: false });
    return json({ found: true, account: accountView({ id: s.id, ...s.data() }) });
  } catch (e) { return errorResponse(e, "circle-account"); }
}

// POST { op: login | setPassword }
export async function POST(request) {
  try {
    requirePortal(request);
    const b = await readJson(request);
    if (b.op === "login") {
      const id = str(b.identifier, 200).toLowerCase();
      if (!id || !b.password) throw bad401();
      const field = id.includes("@") ? "email" : "username";
      const q = await CC.accounts().where(field, "==", field === "username" ? normUsername(id) : id).limit(1).get();
      // Same cost and same answer whether the account exists or not.
      const doc = q.empty ? null : q.docs[0];
      const ok = verifyPassword(String(b.password), doc ? doc.data().passwordHash : "s1$AAAAAAAAAAAAAAAAAAAAAA$AAAA");
      if (!doc || !ok || doc.data().status !== "active") throw bad401();
      await doc.ref.update({ lastLoginAt: Date.now() });
      return json({ ok: true, account: accountView({ id: doc.id, ...doc.data() }) });
    }
    if (b.op === "setPassword") {
      const ref = CC.accounts().doc(String(b.id || ""));
      const s = await ref.get();
      if (!s.exists || !verifyPassword(String(b.current || ""), s.data().passwordHash)) throw bad("Your current password is not right.");
      const p = passwordProblem(b.next); if (p) throw bad(p);
      await ref.update({ passwordHash: hashPassword(b.next) });
      return json({ ok: true });
    }
    throw bad("Unknown op.");
  } catch (e) { return errorResponse(e, "circle-account"); }
}
