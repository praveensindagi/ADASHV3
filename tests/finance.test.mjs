import test from "node:test";
import assert from "node:assert/strict";
import { compute, gstTracker, inventoryStatus, prevMonth, istKey } from "../src/lib/finance/metrics.js";
import { expenseInput, productInput, stockInput, paise, Invalid } from "../src/lib/finance/validate.js";
import { GST_LIMIT_PAISE } from "../src/lib/finance/constants.js";

const today = istKey(Date.now());
const data = (o = {}) => ({ income: [], refunds: [], fees: [], expenses: [], ...o });

test("compute: revenue is cash in minus refunds; profit follows the cost split", () => {
  const d = data({
    income: [{ key: today, amount: 100000_00 }], refunds: [{ key: today, amount: 10000_00 }], fees: [{ key: today, amount: 2000_00 }],
    expenses: [{ date: today, amount: 20000_00, category: "products" }, { date: today, amount: 30000_00, category: "workspace" }],
  });
  const m = compute(d, today, today);
  assert.equal(m.revenue, 90000_00);
  assert.equal(m.direct, 22000_00);            // product cost + gateway fee
  assert.equal(m.grossProfit, 68000_00);
  assert.equal(m.ebitda, 38000_00);
  assert.equal(m.netCash, 100000_00 - 10000_00 - 52000_00);
});

test("compute: soft-deleted expenses are ignored", () => {
  const m = compute(data({ expenses: [{ date: today, amount: 5000_00, category: "workspace", deleted: true }] }), today, today);
  assert.equal(m.overhead, 0);
});

test("prevMonth wraps years both ways", () => {
  assert.equal(prevMonth("2026-01", 1), "2025-12");
  assert.equal(prevMonth("2026-11", 3), "2026-08");
  assert.equal(prevMonth("2025-12", -1), "2026-01");
});

test("gstTracker: flags crossing the ₹20 lakh limit", () => {
  const over = gstTracker(data({ income: [{ key: today, amount: GST_LIMIT_PAISE + 1 }] }), today);
  assert.equal(over.over, true);
  const under = gstTracker(data({ income: [{ key: today, amount: 1000_00 }] }), today);
  assert.equal(under.over, false);
});

test("inventoryStatus: out, reorder and ok", () => {
  const p = (onHand) => ({ id: "x", archived: false, onHand, portionsPerUnit: 10, reorderAtUnits: 2, costPerUnit: 1000_00 });
  const s = inventoryStatus([p(0), p(15), p(80)]);
  assert.deepEqual(s.rows.map((r) => r.state), ["out", "reorder", "ok"]);
});

test("paise: rounds exactly and rejects bad numbers", () => {
  assert.equal(paise("1,234.56"), 123456);
  assert.throws(() => paise("abc"), Invalid);
  assert.throws(() => paise(-5), Invalid);
});

test("expenseInput: drops unknown fields and rejects bad input", () => {
  const ok = expenseInput({ date: today, paidTo: "Nykaa", category: "products", amount: "500", paidBy: "cash", isAdmin: true });
  assert.equal(ok.amount, 50000); assert.equal("isAdmin" in ok, false);
  assert.throws(() => expenseInput({ date: today, paidTo: "x", category: "nope", amount: "5", paidBy: "cash" }), Invalid);
  assert.throws(() => expenseInput({ date: "2020-01-01", paidTo: "x", category: "products", amount: "5", paidBy: "cash" }), Invalid);
  assert.throws(() => expenseInput(null), Invalid);
});

test("productInput and stockInput validate ids, ranges and kinds", () => {
  assert.throws(() => productInput({ step: 9, name: "A", costPerUnit: 1 }), Invalid);
  assert.throws(() => stockInput({ kind: "steal", productId: "abcdefghij", qty: 1 }), Invalid);
  assert.throws(() => stockInput({ kind: "use", productId: "../etc/passwd", qty: 1 }), Invalid);
  assert.equal(stockInput({ kind: "count", productId: "abcdefghij", qty: 0 }).qty, 0);
});

import { incomeTax, advanceTax, dueDates, billSummary, outputGst } from "../src/lib/finance/ca.js";

test("incomeTax: nothing up to ₹12 lakh, slabs and cess above", () => {
  assert.equal(incomeTax(1200000_00), 0);
  assert.equal(incomeTax(1600000_00), Math.round((400000 * 0.05 + 400000 * 0.1 + 400000 * 0.15) * 1.04) * 100);
  assert.equal(incomeTax(-5), 0);
});

test("advanceTax: cumulative 15/45/75/100 and skipped under ₹10,000", () => {
  const a = advanceTax(100000_00, "2026-11-09");
  assert.deepEqual(a.rows.map((r) => r.cumulativePct), [0.15, 0.45, 0.75, 1]);
  assert.equal(a.rows.reduce((s, r) => s + r.amount, 0), 100000_00);
  assert.equal(a.rows[3].date, "2027-03-15");
  assert.equal(a.rows.filter((r) => r.past).length, 2);
  assert.equal(advanceTax(5000_00, "2026-11-09").due, false);
});

test("dueDates: GST returns only when registered; ITR on 31 July", () => {
  const un = dueDates("2026-11-09", { gstRegistered: false });
  assert.equal(un.some((d) => d.title.startsWith("GSTR")), false);
  assert.ok(un.some((d) => d.date === "2027-07-31"));
  const reg = dueDates("2026-11-09", { gstRegistered: true });
  assert.deepEqual(reg.filter((d) => d.title.startsWith("GSTR")).map((d) => d.date), ["2026-11-11", "2026-11-20"]);
  assert.equal(dueDates("2026-11-25", { gstRegistered: true })[0].date, "2026-12-11");
});

test("billSummary and outputGst", () => {
  const s = billSummary([{ date: "2026-05-02", amount: 1180, gstPaid: 180, billRef: "A1", vendorGstin: null }, { date: "2026-05-09", amount: 500, gstPaid: 0, billRef: null }, { date: "2026-06-01", amount: 9, gstPaid: 1, deleted: true }]);
  assert.equal(s.count, 2); assert.equal(s.gstPaid, 180); assert.equal(s.noBillNumber.length, 1); assert.equal(s.gstNoGstin.length, 1);
  assert.equal(outputGst(118000), 18000);
});
