import test from "node:test";
import assert from "node:assert/strict";
import { cleanCouponCode, couponAmount, couponEligibility, couponProblem, publicCoupon } from "../src/lib/couponPure.js";

test("codes are upper-cased and stripped to letters and digits, max 16", () => {
  assert.equal(cleanCouponCode(" ae-welcome 10! "), "AEWELCOME10");
  assert.equal(cleanCouponCode("a".repeat(30)).length, 16);
});
test("percent coupon takes its share, rounded, capped by maxDiscount and by what is left to pay", () => {
  assert.equal(couponAmount({ kind: "percent", value: 10 }, 20000), 2000);
  assert.equal(couponAmount({ kind: "percent", value: 10, maxDiscount: 1500 }, 20000), 1500);
  assert.equal(couponAmount({ kind: "flat", value: 5000 }, 3000), 3000);
});
test("below the minimum subtotal, or with nothing to discount, the coupon gives nothing", () => {
  assert.equal(couponAmount({ kind: "flat", value: 500, minSubtotal: 10000 }, 9999), 0);
  assert.equal(couponAmount({ kind: "flat", value: 500 }, 0), 0);
  assert.equal(couponAmount(null, 5000), 0);
});
test("a negative or junk value never raises the price", () => {
  assert.equal(couponAmount({ kind: "flat", value: -500 }, 5000), 0);
  assert.equal(couponAmount({ kind: "percent", value: "abc" }, 5000), 0);
});
test("look-limited, first-booking-only, Privé and per-client rules each explain themselves", () => {
  const ctx = { looks: ["Douce"], isMember: false, priorBookings: 0, clientUses: 0 };
  assert.match(couponEligibility({ looks: ["Mariée"] }, ctx), /Mariée/);
  assert.equal(couponEligibility({ looks: ["Douce"] }, ctx), "");
  assert.match(couponEligibility({ firstOnly: true }, { ...ctx, priorBookings: 2 }), /first booking/);
  assert.match(couponEligibility({ priveOk: false }, { ...ctx, isMember: true }), /Privé/);
  assert.match(couponEligibility({ perClient: 1 }, { ...ctx, clientUses: 1 }), /already used/);
});
test("inactive, expired, not-yet-active and fully used coupons are refused", () => {
  const now = Date.now();
  assert.ok(couponProblem(null, now));
  assert.ok(couponProblem({ active: false }, now));
  assert.match(couponProblem({ expiresAt: now - 1 }, now), /expired/);
  assert.match(couponProblem({ startsAt: now + 1000 }, now), /yet/);
  assert.match(couponProblem({ maxUses: 5, used: 5 }, now), /fully used/);
  assert.equal(couponProblem({ maxUses: 5, used: 4, expiresAt: now + 1000 }, now), "");
});
test("an old coupon without the newer fields still reads safely", () => {
  const c = publicCoupon("OLD10", { kind: "percent", value: 10 });
  assert.equal(c.priveOk, true); assert.equal(c.partnerCommission, true); assert.equal(c.firstOnly, false); assert.deepEqual(c.looks, []);
});
