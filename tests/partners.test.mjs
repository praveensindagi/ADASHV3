import test from "node:test";
import assert from "node:assert/strict";
import { tierFor, nextTier, commissionOf, commissionBaseOf, phoneKey, referralLink, BASE_COMMISSION_RATE } from "../src/lib/partners.ts";

test("tiers by completed bookings: 0, 5, 15, 30", () => {
  assert.equal(tierFor(0).key, "Associate"); assert.equal(tierFor(4).key, "Associate");
  assert.equal(tierFor(5).key, "Silver"); assert.equal(tierFor(15).key, "Gold"); assert.equal(tierFor(30).key, "Platinum"); assert.equal(tierFor(99).key, "Platinum");
});
test("next tier shows what remains and progress; the top tier has none", () => {
  const n = nextTier(10);
  assert.equal(n.tier.key, "Gold"); assert.equal(n.remaining, 5); assert.equal(n.progress, 0.5);
  assert.equal(nextTier(30), null);
});
test("commission is a percentage rounded to the paisa, not a whole rupee", () => {
  assert.equal(commissionOf(24999, 5), 1249.95);
  assert.equal(commissionOf(0, BASE_COMMISSION_RATE), 0);
});
test("the demand charge is left out of what commission is worked out on, and the base never goes negative", () => {
  assert.equal(commissionBaseOf(44497, 2500), 41997);
  assert.equal(commissionBaseOf(1000, 5000), 0);
});
test("phone numbers match on their last ten digits; the referral link carries the code", () => {
  assert.equal(phoneKey("+91 98765-43210"), "9876543210");
  assert.match(referralLink("AEPARTNER101"), /ref=AEPARTNER101$/);
});
