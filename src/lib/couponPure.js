// Coupon rules shared by the booking page (preview) and the server (the amount actually charged).
// A coupon takes a percentage or a flat rupee amount off the booking value (after any Privé loyalty reward).
// It does not combine with an E-Gift Card or a referral code. Codes are 4 to 16 letters or digits.
export const COUPON_RE = /^[A-Z][A-Z0-9]{3,15}$/;
export const cleanCouponCode = (v) => String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);

/** Rupees off `discountable`. Never more than what is left to pay. Returns 0 below the coupon's minimum. */
export function couponAmount(coupon, discountable) {
  if (!coupon || !(discountable > 0)) return 0;
  if (discountable < (Number(coupon.minSubtotal) || 0)) return 0;
  const raw = coupon.kind === "percent" ? Math.round((discountable * (Number(coupon.value) || 0)) / 100) : Math.round(Number(coupon.value) || 0);
  const cap = Number(coupon.maxDiscount) > 0 ? Number(coupon.maxDiscount) : Infinity;
  return Math.min(Math.max(0, raw), discountable, cap);
}

/** The fields of a coupon that the booking page and the server both read. Old coupons simply lack the new ones. */
export function publicCoupon(code, d) {
  return {
    code, title: String(d.title || ""), kind: d.kind === "percent" ? "percent" : "flat", value: Number(d.value) || 0,
    minSubtotal: Number(d.minSubtotal) || 0, maxDiscount: Number(d.maxDiscount) || 0, looks: Array.isArray(d.looks) ? d.looks : [],
    perClient: Number(d.perClient) || 0, firstOnly: d.firstOnly === true, priveOk: d.priveOk !== false,
    combineReferral: d.combineReferral === true, partnerCommission: d.partnerCommission !== false, expiresAt: d.expiresAt || 0,
  };
}

/**
 * Why this client's booking can't use the coupon, or "" when it can.
 * ctx = { looks: [makeup types in the booking], isMember, priorBookings: number, clientUses: number }
 */
export function couponEligibility(c, ctx) {
  if (!c) return "";
  if (c.looks && c.looks.length && !(ctx.looks || []).some((l) => c.looks.includes(l))) return `This coupon is for ${c.looks.join(", ")} looks only.`;
  if (c.firstOnly && ctx.priorBookings > 0) return "This coupon is for a first booking only.";
  if (c.priveOk === false && ctx.isMember) return "This coupon isn’t available to Privé members.";
  if (c.perClient > 0 && ctx.clientUses >= c.perClient) return "You have already used this coupon the most times it allows.";
  return "";
}

/** Why a coupon cannot be used right now, or "" when it can. `now` is milliseconds. */
export function couponProblem(c, now = Date.now()) {
  if (!c || c.active === false) return "This coupon isn’t valid. Check it and try again.";
  if (c.expiresAt && now > c.expiresAt) return "This coupon has expired.";
  if (c.startsAt && now < c.startsAt) return "This coupon isn’t active yet.";
  if (c.maxUses > 0 && (c.used || 0) >= c.maxUses) return "This coupon has been fully used.";
  return "";
}
