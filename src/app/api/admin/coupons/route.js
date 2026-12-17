import { adminDb, FieldValue } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { COUPON_RE, cleanCouponCode } from "@/lib/couponPure";
import { Timestamp } from "firebase-admin/firestore";

const LOOKS = ["Soft Glam", "Full Glam", "Airbrush Makeup", "Cocktail Look", "Party & Occasion", "Professional Shoot"];

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const rowOf = (d) => { const x = d.data(); return { code: d.id, kind: x.kind, value: x.value, minSubtotal: x.minSubtotal || 0, maxUses: x.maxUses || 0, used: x.used || 0, startsAt: x.startsAt || 0, expiresAt: x.expiresAt || 0, active: x.active !== false, note: x.note || "", by: x.by || "", createdAt: x.createdAtMs || 0,
  visibility: x.visibility === "private" ? "private" : "public", title: x.title || "", maxDiscount: x.maxDiscount || 0, looks: Array.isArray(x.looks) ? x.looks : [], perClient: x.perClient || 0,
  firstOnly: x.firstOnly === true, priveOk: x.priveOk !== false, combineReferral: x.combineReferral === true, partnerCommission: x.partnerCommission !== false, draft: x.draft === true }; };
const whole = (v, min, max, msg) => { const n = Math.round(Number(v)); if (!Number.isFinite(n) || n < min || n > max) throw new CheckoutError(400, msg, "bad-input"); return n; };

// GET: every coupon, newest first. The website reads these only on the server, never from a browser.
export async function GET(request) {
  try {
    await requireStaff(request);
    const snap = await adminDb().collection("coupons").orderBy("createdAtMs", "desc").limit(200).get();
    // Last 30 days of bookings that used a coupon, for the numbers at the top of the page.
    const since = Date.now() - 30 * 86_400_000;
    const [withCoupon, all30] = await Promise.all([
      adminDb().collection("orders").where("couponDiscount", ">", 0).limit(1000).get(),
      adminDb().collection("orders").where("createdAt", ">=", Timestamp.fromMillis(since)).count().get(),
    ]);
    let redeemed30 = 0, discount30 = 0;
    withCoupon.forEach((o) => { const x = o.data(); const t = x.createdAt?.toMillis ? x.createdAt.toMillis() : 0; if (t >= since) { redeemed30 += 1; discount30 += Number(x.couponDiscount) || 0; } });
    return json({ rows: snap.docs.map(rowOf), stats: { redeemed30, discount30, bookings30: all30.data().count } });
  } catch (e) { return errorResponse(e, "admin-coupons"); }
}

// POST { code, kind: "percent"|"flat", value, minSubtotal?, maxUses?, startsAt?, expiresAt?, note? }  creates a coupon.
// POST { code, active }  switches an existing coupon on or off. Codes are never deleted, so past bookings keep their record.
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const b = await readJson(request);
    const code = cleanCouponCode(b.code);
    if (!COUPON_RE.test(code)) throw new CheckoutError(400, "Use 4 to 16 letters or digits, starting with a letter.", "bad-code");
    const ref = adminDb().collection("coupons").doc(code);
    if (typeof b.active === "boolean" && b.kind === undefined) {
      if (!(await ref.get()).exists) throw new CheckoutError(404, "No such coupon.", "unknown");
      await ref.update({ active: b.active, ...(b.active ? { draft: false } : {}) });
      return json({ ok: true });
    }
    if (b.kind !== "percent" && b.kind !== "flat") throw new CheckoutError(400, "Choose percent or a flat amount.", "bad-kind");
    const value = b.kind === "percent" ? whole(b.value, 1, 100, "A percentage must be between 1 and 100.") : whole(b.value, 1, 1_000_000, "Enter the rupees off.");
    const doc = {
      kind: b.kind, value, minSubtotal: whole(b.minSubtotal || 0, 0, 10_000_000, "Minimum must be a rupee amount."), maxUses: whole(b.maxUses || 0, 0, 1_000_000, "Uses must be 0 or more (0 means unlimited)."),
      startsAt: Number(b.startsAt) > 0 ? Number(b.startsAt) : 0, expiresAt: Number(b.expiresAt) > 0 ? Number(b.expiresAt) : 0,
      note: String(b.note || "").slice(0, 200), active: b.draft !== true, draft: b.draft === true, used: 0,
      visibility: b.visibility === "private" ? "private" : "public", title: String(b.title || "").slice(0, 60),
      maxDiscount: whole(b.maxDiscount || 0, 0, 10_000_000, "Maximum discount must be a rupee amount."), perClient: whole(b.perClient || 0, 0, 1000, "Uses per client must be 0 or more."),
      looks: (Array.isArray(b.looks) ? b.looks : []).filter((l) => LOOKS.includes(l)),
      firstOnly: b.firstOnly === true, priveOk: b.priveOk !== false, combineReferral: b.combineReferral === true, partnerCommission: b.partnerCommission !== false, by: staff.email || staff.uid, createdAtMs: Date.now(), createdAt: FieldValue.serverTimestamp(),
    };
    if (doc.expiresAt && doc.startsAt && doc.expiresAt <= doc.startsAt) throw new CheckoutError(400, "The end date must be after the start date.", "bad-dates");
    await adminDb().runTransaction(async (tx) => {
      if ((await tx.get(ref)).exists) throw new CheckoutError(409, "A coupon with this code already exists.", "exists");
      tx.set(ref, doc);
    });
    return json({ ok: true });
  } catch (e) { return errorResponse(e, "admin-coupons"); }
}
