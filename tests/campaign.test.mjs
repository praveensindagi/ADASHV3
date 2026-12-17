import test from "node:test";
import assert from "node:assert/strict";
import { normalizeCampaign, validateCampaign, campaignAmount, campaignStatus, safeUrl, THEMES, contrast } from "../src/lib/campaignPure.js";

const T = Date.parse("2027-11-26T00:00:00+05:30");
const good = () => ({
  name: "Black Friday", startsAt: T, endsAt: T + 3 * 864e5,
  offer: { kind: "percent", value: 15, cap: 0, minSubtotal: 0, services: [], audience: "all" },
  hero: { on: true, title: "Your best look, for less.", mediaType: "image" }, bar: { on: true, text: "15% off" }, bookingCard: { on: true, title: "Black Friday exclusive" },
});
test("a complete campaign is valid", () => { assert.equal(validateCampaign(normalizeCampaign(good())).ok, true); });
test("missing name, backwards dates and silly discounts are refused", () => {
  assert.equal(validateCampaign(normalizeCampaign({ ...good(), name: "" })).ok, false);
  assert.equal(validateCampaign(normalizeCampaign({ ...good(), endsAt: T - 1 })).ok, false);
  const c = good(); c.offer.value = 95;
  assert.ok(normalizeCampaign(c).offer.value <= 90);
});
test("media links must be https or on the site", () => {
  assert.equal(safeUrl("http://x.com/a.jpg"), "");
  assert.equal(safeUrl("javascript:alert(1)"), "");
  assert.equal(safeUrl("https://x.com/a.jpg"), "https://x.com/a.jpg");
  assert.equal(safeUrl("/img/a.jpg"), "/img/a.jpg");
});
test("offer amounts honour percent, cap, minimum and announcement", () => {
  assert.equal(campaignAmount({ kind: "percent", value: 15, cap: 0, minSubtotal: 0 }, 24999), 3750);
  assert.equal(campaignAmount({ kind: "percent", value: 15, cap: 2000, minSubtotal: 0 }, 24999), 2000);
  assert.equal(campaignAmount({ kind: "percent", value: 15, cap: 0, minSubtotal: 30000 }, 24999), 0);
  assert.equal(campaignAmount({ kind: "none", value: 0 }, 24999), 0);
});
test("every theme is readable", () => { for (const t of Object.values(THEMES)) assert.ok(contrast(t.fg, t.bg) >= 4.5); });
test("status follows the clock", () => {
  const c = { ...normalizeCampaign(good()), status: "scheduled" };
  assert.equal(campaignStatus(c, T - 1), "scheduled"); assert.equal(campaignStatus(c, T + 1), "live"); assert.equal(campaignStatus(c, T + 4 * 864e5), "ended");
});
