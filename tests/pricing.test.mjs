import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_PRICING, validatePricing, normalizePricing, diffPricing } from "../src/lib/pricingPure.js";

test("the standard prices are valid and complete", () => {
  const v = validatePricing(structuredClone(DEFAULT_PRICING));
  assert.equal(v.ok, true);
  assert.equal(Object.keys(v.pricing.servicePrices).length, 11);
});
test("a blank, negative, fractional or oversized price is refused with a message", () => {
  for (const bad of [NaN, -1, 100.5, 9_999_999]) {
    const p = structuredClone(DEFAULT_PRICING); p.servicePrices.Bridal = bad;
    const v = validatePricing(p);
    assert.equal(v.ok, false); assert.match(v.error, /Bridal/);
  }
  const p = structuredClone(DEFAULT_PRICING); p.advancePercent = 5;
  assert.match(validatePricing(p).error, /Advance/);
});
test("only changed fields appear in the diff, with their old and new value", () => {
  const next = structuredClone(DEFAULT_PRICING); next.servicePrices.Bridal = 29999; next.demandCharges.abroad = 30000;
  assert.deepEqual(diffPricing(DEFAULT_PRICING, next), [
    { label: "Bridal", from: 24999, to: 29999 }, { label: "Travel, outside India", from: 25000, to: 30000 },
  ]);
  assert.deepEqual(diffPricing(DEFAULT_PRICING, structuredClone(DEFAULT_PRICING)), []);
});
test("damaged stored data falls back to safe values", () => {
  assert.equal(normalizePricing({ servicePrices: { Bridal: "abc" } }).servicePrices.Bridal, 24999);
});
