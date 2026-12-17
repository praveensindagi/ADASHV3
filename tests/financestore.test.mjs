// The finance store, bill flow and statements, run against an in-memory copy of Firestore (same calls the dashboard makes).
import test from "node:test";
import assert from "node:assert/strict";
import { reset, seed } from "./mocks/clientDb.js";
const store = await import("../src/lib/finance/store.js");
const { overview, caView } = await import("../src/lib/finance/service.js");
const { expenseInput, billInput } = await import("../src/lib/finance/validate.js");
const { istKey } = await import("../src/lib/finance/metrics.js");

const owner = { email: "o@x.com", uid: "u1" };
const today = istKey(Date.now());
const exp = (extra = {}) => expenseInput({ date: today, paidTo: "Sephora", category: "products", description: "Foundation", amount: 1500, gstPaid: 0, paidBy: "business_upi", ...extra });

test("an expense is saved, listed, edited and soft-deleted", async () => {
  reset();
  const id = await store.addExpense(exp(), owner);
  let rows = await store.listExpenses(today, today);
  assert.equal(rows.length, 1); assert.equal(rows[0].amount, 150000); assert.equal(rows[0].createdBy, "o@x.com");
  await store.updateExpense(id, exp({ amount: 2000 }), owner);
  assert.equal((await store.listExpenses(today, today))[0].amount, 200000);
  await store.deleteExpense(id, owner);
  assert.equal((await store.listExpenses(today, today)).length, 0);
});

test("a bill waiting to be paid becomes an expense exactly once", async () => {
  reset();
  const b = billInput({ date: today, dueDate: today, vendor: "Nykaa", billNo: "INV-1", category: "products", note: "", amount: 3000, gstPaid: 0, payNow: false, paidBy: "business_upi" });
  const r = await store.addBill(b, owner);
  assert.equal(r.status, "due");
  assert.equal((await store.listOpenBills()).length, 1);
  await assert.rejects(store.addBill(b, owner), /already recorded/);                 // same vendor + number
  await store.payBill(r.billId, "business_upi", today, owner);
  assert.equal((await store.listOpenBills()).length, 0);
  assert.equal((await store.listExpenses(today, today)).length, 1);
  await assert.rejects(store.payBill(r.billId, "business_upi", today, owner), /already paid/);
});

test("stock moves keep on-hand and history together and refuse to go below zero", async () => {
  reset();
  const pid = await store.addProduct({ name: "Serum", type: "Serum", step: 1, costPerUnit: 400000, portionsPerUnit: 40, reorderAtUnits: 1, sellsAt: null }, owner);
  assert.equal((await store.moveStock({ productId: pid, kind: "receive", qty: 2, unitCost: null, bookingId: null, note: "" }, owner)).onHand, 80);
  assert.equal((await store.moveStock({ productId: pid, kind: "use", qty: 5, unitCost: null, bookingId: null, note: "" }, owner)).onHand, 75);
  await assert.rejects(store.moveStock({ productId: pid, kind: "use", qty: 500, unitCost: null, bookingId: null, note: "" }, owner), /more than is in stock/);
  assert.equal((await store.recentStock(10)).length, 2);
});

test("overview and CA view are built from live orders plus typed expenses", async () => {
  reset();
  seed("orders", "o1", { createdAt: Date.now(), status: "confirmed", payments: [{ amount: 10000, at: Date.now(), reference: "pu_x" }], fullName: "Asha", dateKeys: [] });
  await store.addExpense(exp({ amount: 1000 }), owner);
  const o = await overview();
  assert.equal(o.periods.month.revenue, 1000000);
  assert.equal(o.periods.month.cashOut, 100000);
  const ca = await caView();
  assert.ok(ca.tax !== undefined && ca.due);
});
