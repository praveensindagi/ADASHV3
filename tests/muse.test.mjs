import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_MUSE, normalizeMuse, netPaise, poolPaise, distribute, validateShares, splitPool, bookingState, buildMonth, checkMonth, moodApproved, shootState, shootsLeft, profileChecklist, canPay, nextMonth, payDate, maskAccount } from "../src/lib/musePure.js";

const cfg0 = { ...DEFAULT_MUSE, gstPct: 0, poolBp: 1000 };   // the pool maths is still supported; the default is now no pool
const M = (id, code, shareBp, extra = {}) => ({ id, name: id, code, shareBp, ambassador: true, status: "active", fromMonth: "2026-03", ...extra });
const models = [M("anya", "ANYA40", 2500), M("mira", "MIRA", 2000), M("rhea", "RHEA", 2000), M("tara", "TARA", 1500), M("isha", "ISHA", 1000), M("zoya", "ZOYA", 1000)];
const done = (id, date, rupees, code = "") => ({ id, status: "Completed", date, totalDue: rupees, amountPaid: rupees, balanceDue: 0, paid: true, partnerCode: code });

test("net is gross without GST, half up", () => {
  assert.equal(netPaise(11800, 18), 10000);
  assert.equal(netPaise(10000, 0), 10000);
  assert.equal(netPaise(1, 18), 1);
});
test("the pool is a percentage of net sales", () => { assert.equal(poolPaise(15200000, 1000), 1520000); });
test("normalise keeps money inside safe limits", () => {
  assert.equal(normalizeMuse({ poolBp: 999999 }).poolBp, 5000);
  assert.equal(normalizeMuse({ split: "odd" }).split, "set");
  assert.equal(normalizeMuse(null).payoutDay, 10);
});
test("distribute always adds up to the total", () => {
  for (const [t, w] of [[100, [1, 1, 1]], [1, [1, 1]], [999, [3, 5, 7]], [0, [1, 2]], [50, [0, 0]]]) {
    const out = distribute(t, w);
    assert.equal(out.reduce((a, b) => a + b, 0), w.every((x) => x === 0) ? 0 : t);
  }
  assert.deepEqual(distribute(100, [1, 1, 1]), [34, 33, 33]);
});
test("shares must add to 100% when set by the studio", () => {
  assert.equal(validateShares(models, "2026-12", "set").ok, true);
  const bad = models.map((m) => (m.id === "tara" ? { ...m, shareBp: 1000 } : m));
  const v = validateShares(bad, "2026-12", "set");
  assert.equal(v.ok, false); assert.equal(v.left, 500); assert.match(v.error, /5%/);
  assert.equal(validateShares(bad, "2026-12", "equal").ok, true);
});
test("equal split gives every live model the same", () => {
  const s = splitPool(1000000, models, "2026-12", "equal");
  assert.equal(Object.values(s).reduce((a, b) => a + b, 0), 1000000);
  assert.ok(Math.max(...Object.values(s)) - Math.min(...Object.values(s)) <= 1);
});
test("a model joins the pool from her month and leaves from the pause month", () => {
  const ms = [M("a", "A", 5000, { fromMonth: "2026-12" }), M("b", "B", 5000, { fromMonth: "2026-03", pausedFrom: "2027-01" }), M("c", "C", 0, { status: "invited" })];
  assert.equal(Object.keys(splitPool(100, ms, "2026-11", "set")).join(), "b");
  assert.equal(Object.keys(splitPool(100, ms, "2026-12", "set")).join(), "a,b");
  assert.equal(Object.keys(splitPool(100, ms, "2027-01", "set")).join(), "a");
});
test("only done and fully paid bookings are cleared", () => {
  assert.equal(bookingState(done("1", "2026-12-02", 1000)), "cleared");
  assert.equal(bookingState({ id: "2", status: "Completed", totalDue: 1000, amountPaid: 500, balanceDue: 500 }), "processing");
  assert.equal(bookingState({ id: "3", status: "Confirmed", totalDue: 1000, amountPaid: 1000, balanceDue: 0 }), "processing");
  assert.equal(bookingState({ id: "4", status: "Cancelled", totalDue: 1000, amountPaid: 1000 }), null);
  assert.equal(bookingState({ id: "5", status: "Pending", totalDue: 1000 }), null);
});
test("the December example from the design adds up", () => {
  const days = [["2026-12-02", 21200], ["2026-12-04", 42400], ["2026-12-07", 21200], ["2026-12-09", 38400], ["2026-12-11", 28800]];
  const bookings = days.map(([d, n], i) => done("b" + i, d, n, i === 0 ? "ANYA40" : ""));
  bookings.push({ id: "open", status: "Completed", date: "2026-12-13", totalDue: 86000, amountPaid: 0, balanceDue: 86000 });
  const r = buildMonth({ month: "2026-12", bookings, models, cfg: cfg0, referrals: { anya: 1 } });
  assert.equal(r.netPaise, 15200000);
  assert.equal(r.poolPaise, 1520000);
  assert.equal(r.processingNetPaise, 8600000);
  assert.equal(r.processingPoolPaise, 860000);
  const a = r.lines.anya;
  assert.equal(a.pool, 380000);
  assert.equal(a.days.map((d) => d.pool).join(), "53000,106000,53000,96000,72000");
  assert.equal(a.promo, 2120000 * 0.1);     // her one coded booking, 10% of 21,200
  assert.equal(a.referral, 50000);
  assert.equal(a.total, a.pool + a.promo + a.referral);
  assert.equal(Object.values(r.lines).reduce((s, l) => s + l.pool, 0), r.poolPaise);
  assert.equal(r.lines.zoya.pool, 152000);
  assert.deepEqual(checkMonth(r, cfg0), { ok: true });
});
test("a refund after a month closed comes off the month it happens in", () => {
  const later = { id: "old", status: "Cancelled", date: "2026-11-20", totalDue: 1000, refundAmount: 1000, refundedAt: Date.parse("2026-12-05T10:00:00Z") };
  const r = buildMonth({ month: "2026-12", bookings: [done("n", "2026-12-03", 5000), later], models, cfg: cfg0, clearedBefore: ["old"] });
  assert.equal(r.adjustmentPaise, -100000);
  assert.equal(r.netPaise, 400000);
  const none = buildMonth({ month: "2026-12", bookings: [done("n", "2026-12-03", 5000), later], models, cfg: cfg0 });
  assert.equal(none.adjustmentPaise, 0);
});
test("a slow month earns zero, not an error", () => {
  const r = buildMonth({ month: "2026-12", bookings: [], models, cfg: cfg0 });
  assert.equal(r.poolPaise, 0);
  assert.equal(r.lines.anya.total, 0);
  assert.deepEqual(checkMonth(r, cfg0), { ok: true });
});
test("a tampered snapshot is refused", () => {
  const r = buildMonth({ month: "2026-12", bookings: [done("n", "2026-12-03", 5000)], models, cfg: cfg0 });
  const bad = { ...r, poolPaise: r.poolPaise + 1 };
  assert.equal(checkMonth(bad, cfg0).ok, false);
  const bad2 = { ...r, lines: { ...r.lines, anya: { ...r.lines.anya, total: r.lines.anya.total + 5 } } };
  assert.equal(checkMonth(bad2, cfg0).ok, false);
});
test("GST is taken out before the pool", () => {
  const r = buildMonth({ month: "2026-12", bookings: [done("n", "2026-12-03", 1180)], models, cfg: { ...DEFAULT_MUSE, gstPct: 18, poolBp: 1000 } });
  assert.equal(r.netPaise, 100000);
  assert.equal(r.poolPaise, 10000);
});
test("mood board is approved only when every called model approved the latest version", () => {
  const s = { published: true, calledIds: ["a", "b"], mood: [{ v: 1 }, { v: 2 }], answers: { a: { v: 2, answer: "approved" }, b: { v: 1, answer: "approved" } } };
  assert.equal(moodApproved(s), false);
  assert.equal(shootState(s), "published");
  s.answers.b = { v: 2, answer: "approved" };
  assert.equal(moodApproved(s), true);
  assert.equal(shootState(s), "approved");
  assert.equal(shootState({ ...s, shotAt: 1 }), "shot");
  assert.equal(shootState({ published: false }), "draft");
  s.answers.b = { v: 2, answer: "change" };
  assert.equal(moodApproved(s), false);
});
test("shoots a year count only shoots marked shot, from the agreement date", () => {
  const m = { id: "a", agreementAt: "2026-06-07T06:00:00Z" };
  const shoots = [{ calledIds: ["a"], shotAt: Date.parse("2026-12-02") }, { calledIds: ["a"] }, { calledIds: ["b"], shotAt: Date.parse("2026-12-03") }];
  assert.equal(shootsLeft(m, shoots, DEFAULT_MUSE, Date.parse("2026-12-14")), 1);
  assert.equal(shootsLeft(m, shoots, DEFAULT_MUSE, Date.parse("2027-07-01")), 2);   // a new agreement year
});
test("profile checklist and payout gate", () => {
  const empty = profileChecklist({});
  assert.equal(Object.values(empty).some(Boolean), false);
  const m = { agreementAt: "2026-06-07", idChecked: true, bank: { last4: "4821" }, profile: { fullName: "A", dob: "1999-03-14", skinTone: 5, measurements: { height: 170, bust: 86, waist: 64, hips: 92, dress: "S", shoe: 6 } } };
  assert.equal(Object.values(profileChecklist(m)).every(Boolean), true);
  assert.equal(canPay({ closed: false }, m).ok, false);
  assert.equal(canPay({ closed: true }, {}).ok, false);
  assert.equal(canPay({ closed: true }, m).ok, true);
});
test("dates and masks", () => {
  assert.equal(nextMonth("2026-12"), "2027-01");
  assert.equal(payDate("2026-12", 10), "2027-01-10");
  assert.equal(maskAccount("123456784821"), "••••••••4821");
});

test("only brand ambassadors share in the pool; models keep their code and referral earnings", () => {
  const mix = [M("amb", "AMB", 10000), M("mod", "MOD", 0, { ambassador: false })];
  const r = buildMonth({ month: "2026-12", bookings: [done("p", "2026-12-03", 100000, "MOD")], models: mix, cfg: { ...DEFAULT_MUSE, gstPct: 0 } });
  const amb = r.lines.amb, mod = r.lines.mod;
  assert.equal(amb.pool, r.poolPaise);
  assert.equal(mod.pool, 0);
  assert.ok(mod.promo > 0);
});
