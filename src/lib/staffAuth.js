import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { CheckoutError } from "@/lib/checkout/shared";

/** Verifies the Firebase ID token in "Authorization: Bearer ..." and that the person has a staff/{uid} document. */
export async function requireStaff(request) {
  const m = /^Bearer (.+)$/.exec(request.headers.get("authorization") || "");
  if (!m) throw new CheckoutError(401, "Please sign in.", "unauthenticated");
  let u;
  try { u = await adminAuth().verifyIdToken(m[1]); } catch { throw new CheckoutError(401, "Please sign in again.", "unauthenticated"); }
  const s = await adminDb().collection("staff").doc(u.uid).get();
  if (!s.exists) throw new CheckoutError(403, "Staff only.", "forbidden");
  return u;
}
