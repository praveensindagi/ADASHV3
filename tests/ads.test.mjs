import test from "node:test";
import assert from "node:assert/strict";
import { cleanAttribution, isMetaTouch, ATTR_WINDOW_MS } from "../src/lib/attributionPure.js";
import { creditOrders, campaignRows, creativeRows, lookRows, shares, dailySeries, insights, compact, actionCount, istDay } from "../src/lib/adsPure.js";

const NOW = Date.UTC(2026, 10, 16, 6, 0, 0);
const base = { createdMs: NOW, attribution: { source: "meta", campaign: "111", content: "901", at: NOW - 86_400_000 }, status: "confirmed", paymentStatus: "paid", paidOnline: true, totalDue: 20000, events: [{ look: "Soft Glam" }] };

test("attribution is whitelisted, shortened and must be recent", () => {
  const a = cleanAttribution({ utm_source: "meta", utm_campaign: "111", utm_content: "x".repeat(300), junk: "<script>", fbclid: "AbC123", at: NOW - 1000 }, NOW);
  assert.equal(a.source, "meta"); assert.equal(a.campaign, "111"); assert.equal(a.content.length, 100); assert.equal(a.junk, undefined); assert.equal(a.at, NOW - 1000);
  assert.equal(cleanAttribution({ utm_source: "newsletter<b>" }, NOW).source, "newsletterb", "markup characters are stripped");
  assert.equal(cleanAttribution({}, NOW), null); assert.equal(cleanAttribution(null, NOW), null); assert.equal(cleanAttribution("x", NOW), null);
  assert.equal(cleanAttribution({ utm_source: "meta", at: NOW - 90 * 86_400_000 }, NOW).at, NOW, "an old or forged click time becomes now");
  assert.equal(cleanAttribution({ utm_source: "meta", at: NOW + 9e9 }, NOW).at, NOW);
});

test("only Meta visits count as Meta", () => {
  assert.equal(isMetaTouch({ source: "Instagram" }), true); assert.equal(isMetaTouch({ fbclid: "x" }), true);
  assert.equal(isMetaTouch({ source: "google" }), false); assert.equal(isMetaTouch(null), false);
});

test("credit: paid, verified, within 7 days, not cancelled, no code on it", () => {
  const r = creditOrders([
    base,
    { ...base, attribution: { ...base.attribution, at: NOW - ATTR_WINDOW_MS - 1000 } },       // click too long ago
    { ...base, status: "cancelled" },
    { ...base, paidOnline: false },                                                           // not verified
    { ...base, paymentStatus: "not_required" },
    { ...base, couponCode: "DIWALI15" }, { ...base, partnerCode: "AEPARTNERX" }, { ...base, referral: { code: "ABC" } },
    { ...base, attribution: { source: "google", at: NOW } },                                  // not Meta
    { ...base, attribution: null },
  ]);
  assert.equal(r.credited.length, 1); assert.equal(r.credited[0].value, 20000); assert.deepEqual(r.credited[0].looks, ["Soft Glam"]);
  assert.equal(r.toCode, 3); assert.equal(r.unverified, 2); assert.equal(r.tagged, 8);
});

test("campaigns match their bookings by Meta id or exact name, with return and cost per booking", () => {
  const camps = [{ id: "111", name: "Mariée · Bridal Reels", status: "live", spend: 30000, clicks: 3100, impressions: 90000, reach: 20000 }, { id: "222", name: "Fête", status: "paused", spend: 8000, clicks: 600, impressions: 9000, reach: 8000 }];
  const credited = [{ campaign: "111", value: 60000, looks: [], at: NOW, content: "" }, { campaign: "111", value: 30000, looks: [], at: NOW, content: "" }, { campaign: "fête", value: 8000, looks: [], at: NOW, content: "" }, { campaign: "unknown", value: 5, looks: [], at: NOW, content: "" }];
  const rows = campaignRows(camps, credited);
  assert.deepEqual([rows[0].bookings, rows[0].perBooking, rows[0].revenue, rows[0].ret, rows[0].frequency], [2, 15000, 90000, 3, 4.5]);
  assert.deepEqual([rows[1].bookings, rows[1].ret], [1, 1]);
});

test("creatives rank by bookings; looks and shares roll up", () => {
  const ads = [{ id: "901", name: "Reel · Bridal trial", spend: 4000 }, { id: "902", name: "Story · Soft glam", spend: 3000 }, { id: "903", name: "Idle", spend: 0 }];
  const c = creativeRows(ads, [{ content: "901" }, { content: "901" }, { content: "Story · Soft glam" }]);
  assert.deepEqual(c.map((x) => [x.name, x.bookings, x.perBooking]), [["Reel · Bridal trial", 2, 2000], ["Story · Soft glam", 1, 3000]]);
  assert.deepEqual(lookRows([{ looks: ["A", "A", "B"] }, { looks: ["C", "D", "E", "F"] }], 2), [{ name: "A", count: 2 }, { name: "B", count: 1 }, { name: "Others", count: 4 }]);
  assert.deepEqual(shares([{ name: "a", value: 6 }, { name: "b", value: 3 }, { name: "c", value: 1 }], 2), [{ name: "a", pct: 60 }, { name: "b", pct: 30 }, { name: "Other", pct: 10 }]);
  assert.deepEqual(shares([], 2), []);
});

test("daily series has one point per day, oldest first, with zeros", () => {
  const s = dailySeries({ [istDay(NOW)]: 1000 }, [{ at: NOW, value: 5000 }], 3, NOW);
  assert.equal(s.length, 3); assert.equal(s[2].day, istDay(NOW)); assert.deepEqual([s[2].spend, s[2].revenue, s[0].spend], [1000, 5000, 0]);
});

test("suggestions come from the numbers", () => {
  const mk = (o) => ({ id: "1", name: "C", status: "live", spend: 5000, bookings: 3, perBooking: 1667, ret: 5, frequency: 1.2, ...o });
  const out = insights({ campaigns: [mk({ name: "Hot", frequency: 4.2 }), mk({ name: "Dry", bookings: 0, perBooking: 0, ret: 0 }), mk({ name: "Cheap", perBooking: 1000 }), mk({ name: "Dear", perBooking: 2000, ret: 2.5 }), mk({ name: "Idle", status: "paused", ret: 1.5 })], taggedOrders: 3, totalOrders: 40 });
  const t = out.map((x) => x.title).join("|");
  assert.match(t, /Hot has been seen 4.2 times/); assert.match(t, /Dry spent ₹5,000 with no booking/);
  assert.ok(out.length <= 4);
  assert.deepEqual(insights({ campaigns: [], taggedOrders: 0, totalOrders: 0 }), []);
  assert.match(insights({ campaigns: [], taggedOrders: 3, totalOrders: 40 })[0].title, /Only 8% of bookings/);
});

test("numbers: lakh display and action counts", () => {
  assert.equal(compact(340000), "3.4L"); assert.equal(compact(9800), "9,800"); assert.equal(compact(21000000), "2.1Cr");
  assert.equal(actionCount([{ action_type: "link_click", value: "40" }, { action_type: "x", value: "9" }, { action_type: "link_click", value: "2" }], "link_click"), 42);
  assert.equal(actionCount(undefined, "a"), 0);
});
