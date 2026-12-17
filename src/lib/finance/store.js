import { db as clientDb, FieldValue } from "@/lib/finance/clientDb";
import { CheckoutError } from "@/lib/checkout/shared";
import { istKey } from "./metrics";

// Firestore access (from the browser, owner only by firestore.rules) for the manual side of finance: expenses, inventory, stock moves, settings.
const db = () => clientDb();
const ts = (t) => (t?.toMillis ? t.toMillis() : typeof t === "number" ? t : 0);
const plain = (d) => ({ id: d.id, ...d.data(), createdAt: ts(d.data().createdAt), updatedAt: ts(d.data().updatedAt) });

export async function listExpenses(from, to, limit = 2000) {
  const s = await db().collection("finExpenses").where("date", ">=", from).where("date", "<=", to).orderBy("date", "desc").limit(limit).get();
  return s.docs.map(plain).filter((e) => !e.deleted);
}
export async function addExpense(e, owner) {
  const ref = await db().collection("finExpenses").add({ ...e, reimbursed: e.paidBy !== "owner_personal", deleted: false, createdBy: owner.email, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
  return ref.id;
}
export async function updateExpense(id, e, owner) {
  const ref = db().collection("finExpenses").doc(id), s = await ref.get();
  if (!s.exists || s.data().deleted) throw new CheckoutError(404, "Not found.", "not-found");
  await ref.update({ ...e, reimbursed: e.paidBy === "owner_personal" ? Boolean(s.data().reimbursed) : true, updatedBy: owner.email, updatedAt: FieldValue.serverTimestamp() });
}
export async function setReimbursed(id, value) {
  const ref = db().collection("finExpenses").doc(id);
  if (!(await ref.get()).exists) throw new CheckoutError(404, "Not found.", "not-found");
  await ref.update({ reimbursed: Boolean(value), updatedAt: FieldValue.serverTimestamp() });
}
export async function deleteExpense(id, owner) {   // soft delete: the audit trail and totals history stay recoverable
  const ref = db().collection("finExpenses").doc(id);
  if (!(await ref.get()).exists) throw new CheckoutError(404, "Not found.", "not-found");
  await ref.update({ deleted: true, deletedBy: owner.email, updatedAt: FieldValue.serverTimestamp() });
}

export async function listProducts() {
  const s = await db().collection("finProducts").orderBy("step").limit(500).get();
  return s.docs.map(plain).filter((p) => !p.archived).sort((a, b) => a.step - b.step || a.name.localeCompare(b.name));
}
export async function addProduct(p, owner) {
  const ref = await db().collection("finProducts").add({ ...p, onHand: 0, archived: false, createdBy: owner.email, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
  return ref.id;
}
export async function updateProduct(id, p) {
  const ref = db().collection("finProducts").doc(id);
  if (!(await ref.get()).exists) throw new CheckoutError(404, "Not found.", "not-found");
  await ref.update({ ...p, updatedAt: FieldValue.serverTimestamp() });
}
export async function archiveProduct(id) {
  await db().collection("finProducts").doc(id).update({ archived: true, updatedAt: FieldValue.serverTimestamp() });
}

/** One transaction changes on-hand AND records the move, so stock can never drift from its history. */
export async function moveStock(m, owner) {
  const pref = db().collection("finProducts").doc(m.productId), sref = db().collection("finStock").doc();
  return db().runTransaction(async (tx) => {
    const p = await tx.get(pref);
    if (!p.exists || p.data().archived) throw new CheckoutError(404, "Product not found.", "not-found");
    const d = p.data(), per = d.portionsPerUnit;
    let delta;
    if (m.kind === "receive") delta = m.qty * per;                 // qty = units delivered
    else if (m.kind === "count") delta = m.qty * per - d.onHand;   // qty = units counted on the shelf
    else delta = -m.qty;                                            // use / wastage: qty = sessions' worth (portions)
    const next = d.onHand + delta;
    if (next < 0) throw new CheckoutError(409, "That is more than is in stock.", "insufficient");
    const unitCost = m.kind === "receive" && m.unitCost !== null ? m.unitCost : d.costPerUnit;
    const portionCost = Math.round(unitCost / per);
    tx.update(pref, { onHand: next, ...(m.kind === "receive" && m.unitCost !== null ? { costPerUnit: m.unitCost } : {}), updatedAt: FieldValue.serverTimestamp() });
    tx.set(sref, { productId: m.productId, name: d.name, step: d.step, kind: m.kind, delta, qty: m.qty, portionCost, bookingId: m.bookingId, note: m.note, date: istKey(Date.now()), by: owner.email, createdAt: FieldValue.serverTimestamp() });
    return { onHand: next };
  });
}
export async function stockUseCostByBooking(from) {
  const s = await db().collection("finStock").where("date", ">=", from).get();
  const out = {};
  for (const d of s.docs) { const m = d.data(); if (m.kind === "use" && m.bookingId) out[m.bookingId] = (out[m.bookingId] || 0) + Math.abs(m.delta) * m.portionCost; }
  return out;
}
export async function recentStock(limit = 30) {
  const s = await db().collection("finStock").orderBy("createdAt", "desc").limit(limit).get();
  return s.docs.map(plain);
}

export async function getSettings() {
  const d = await db().collection("finSettings").doc("main").get();
  const v = d.exists ? d.data() : {};
  return { openingBalance: v.openingBalance || 0, openingDate: v.openingDate || null, gstRegistered: Boolean(v.gstRegistered), budgets: v.budgets || {} };
}
export async function saveSettings(s) {
  await db().collection("finSettings").doc("main").set({ ...s, updatedAt: FieldValue.serverTimestamp() });
}

// ---- Vendor bills that are not paid yet. They become an expense (cash basis) only when marked paid. ----
const norm = (v) => String(v || "").trim().toLowerCase().replace(/\s+/g, " ");
export async function listOpenBills() {
  const s = await db().collection("finBills").where("status", "==", "due").limit(300).get();
  return s.docs.map(plain).sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));
}
/** Same vendor and same bill number, among unpaid bills and the last 400 days of expenses. */
export async function billExists(vendor, billNo, fromKey) {
  const [open, paid] = await Promise.all([listOpenBills(), listExpenses(fromKey, "9999-12-31", 2000)]);
  const v = norm(vendor), n = norm(billNo);
  return open.some((b) => norm(b.vendor) === v && norm(b.billNo) === n) || paid.some((e) => norm(e.paidTo) === v && norm(e.billRef) === n);
}
const expenseFromBill = (b, paidBy, date) => ({
  date, paidTo: b.vendor, category: b.category, description: b.note || "", amount: b.amount, gstPaid: b.gstPaid, paidBy, bookingId: null, billRef: b.billNo, vendorGstin: b.vendorGstin || null, attachment: b.attachment || null,
});
export async function addBill(b, owner) {
  if (await billExists(b.vendor, b.billNo, istKey(Date.now() - 400 * 864e5))) throw new CheckoutError(409, "This bill is already recorded (same vendor and bill number).", "duplicate");
  if (b.payNow) return { expenseId: await addExpense(expenseFromBill({ vendor: b.vendor, category: b.category, note: b.note, amount: b.amount, gstPaid: b.gstPaid, billNo: b.billNo, vendorGstin: b.vendorGstin, attachment: b.attachment }, b.paidBy, b.date), owner), status: "paid" };
  const ref = await db().collection("finBills").add({
    date: b.date, dueDate: b.dueDate, vendor: b.vendor, billNo: b.billNo, category: b.category, note: b.note, amount: b.amount, gstPaid: b.gstPaid, vendorGstin: b.vendorGstin, attachment: b.attachment || null,
    status: "due", createdBy: owner.email, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp(),
  });
  return { billId: ref.id, status: "due" };
}
/** One transaction: the bill leaves "waiting" and the expense appears, so it can neither be paid twice nor vanish. */
export async function payBill(id, paidBy, paidOn, owner) {
  const bref = db().collection("finBills").doc(id), eref = db().collection("finExpenses").doc();
  return db().runTransaction(async (tx) => {
    const s = await tx.get(bref);
    if (!s.exists) throw new CheckoutError(404, "Not found.", "not-found");
    const b = s.data();
    if (b.status !== "due") throw new CheckoutError(409, "This bill is already paid.", "already-paid");
    tx.set(eref, { ...expenseFromBill(b, paidBy, paidOn), reimbursed: paidBy !== "owner_personal", deleted: false, createdBy: owner.email, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    tx.update(bref, { status: "paid", paidOn, expenseId: eref.id, updatedAt: FieldValue.serverTimestamp() });
    return eref.id;
  });
}
export async function listSalesInvoices(limit = 25) {
  const col = db().collection("invoices");
  const [snap, total] = await Promise.all([col.orderBy("issuedAt", "desc").limit(limit).get(), col.count().get()]);
  const rows = snap.docs.map((d) => {
    const x = d.data(), ms = ts(x.issuedAt) || x.issuedMs || 0, tax = (x.gst?.lines || []).filter((l) => l.label !== "Taxable value").reduce((a, l) => a + (Number(l.amount) || 0), 0);
    return { number: x.number || d.id, name: x.billTo?.name || "", at: ms, total: Math.round((Number(x.total) || 0) * 100), gst: x.gst?.lines?.length ? Math.round(tax * 100) : 0, gstApplies: Boolean(x.gst?.lines?.length), kind: x.kind || "booking" };
  });
  return { rows, count: total.data().count };
}
