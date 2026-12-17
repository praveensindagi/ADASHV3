import { auth, db as firestore } from "../../firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { overview, economics, caView, loadAll } from "./service";
import {
  listExpenses, listProducts, recentStock, getSettings, listOpenBills, listSalesInvoices,
  addExpense, updateExpense, setReimbursed, deleteExpense, addProduct, updateProduct, archiveProduct, moveStock, saveSettings, addBill, payBill,
} from "./store";
import { expenseInput, productInput, stockInput, settingsInput, billInput, Invalid } from "./validate";
import { gstinValid, maskGstin } from "./gstin";
import { istKey, addDays, fyStart, inventoryStatus } from "./metrics";
import { billSummary } from "./ca";
import { CATEGORY_BY_ID, PAYER_IDS } from "./constants";

// The Finance section talks to Firestore directly from the dashboard, the same way every other tab does.
// Who may see or change Finance is decided by firestore.rules: only people listed in the "owners" collection.
// A refusal from Firebase becomes the "owner only" screen (status 403).
const okId = (id) => /^[A-Za-z0-9]{10,40}$/.test(id);

function owner() {
  const u = auth?.currentUser;
  if (!u) throw Object.assign(new Error("Please sign in to the dashboard."), { status: 401 });
  return { email: u.email || "", uid: u.uid };
}

async function trail(o, action, meta) {
  try { if (firestore) await addDoc(collection(firestore, "finAudit"), { at: serverTimestamp(), who: o.email, uid: o.uid, action, meta: JSON.parse(JSON.stringify(meta || {})) }); } catch { /* the trail is best effort */ }
}

const cell = (v) => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const rs = (p) => (p / 100).toFixed(2);

async function view(o, u) {
  const v = u.searchParams.get("view") || "overview", today = istKey(Date.now());
  if (v === "me") { await getSettings(); return { email: o.email }; }   // a refused read here is how the screen learns "not an owner"
  if (v === "overview") return overview();
  if (v === "ca") return caView();
  if (v === "economics") return economics();
  if (v === "settings") return { settings: await getSettings(), email: o.email };
  if (v === "inventory") { const [p, recent] = await Promise.all([listProducts(), recentStock(30)]); return { ...inventoryStatus(p), recent }; }
  if (v === "bills") { const from = fyStart(today), all = await listExpenses(from, today); return { from, today, all, summary: billSummary(all) }; }
  if (v === "invoices") {
    const [open, paid, sales] = await Promise.all([listOpenBills(), listExpenses(addDays(today, -400), today), listSalesInvoices(25)]);
    const rows = [
      ...open.map((b) => ({ key: `b${b.id}`, billId: b.id, billNo: b.billNo, vendor: b.vendor, note: b.note, category: b.category, date: b.date, gstin: b.vendorGstin || "", gstinMasked: maskGstin(b.vendorGstin), amount: b.amount, gst: b.gstPaid, attachment: b.attachment || null, status: "due", dueDate: b.dueDate })),
      ...paid.filter((e) => e.billRef).map((e) => ({ key: `e${e.id}`, billId: "", billNo: e.billRef, vendor: e.paidTo, note: e.description || "", category: e.category, date: e.date, gstin: e.vendorGstin || "", gstinMasked: maskGstin(e.vendorGstin), amount: e.amount, gst: e.gstPaid, attachment: e.attachment || null, status: "paid", dueDate: "" })),
    ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 200);
    const since = addDays(today, -29), last30 = rows.filter((r) => r.date >= since);
    const withGst = last30.filter((r) => r.gstin && gstinValid(r.gstin));
    return {
      today, rows, sales: sales.rows,
      stats: {
        bills30: last30.length, total30: last30.reduce((s, r) => s + r.amount, 0),
        waitingCount: open.length, waitingAmount: open.reduce((s, b) => s + b.amount, 0), nextDue: open.map((b) => b.dueDate).filter(Boolean).sort()[0] || "",
        inputGst: withGst.reduce((s, r) => s + r.gst, 0), withGstin: withGst.length, billCount30: last30.length, invoiceCount: sales.count,
      },
    };
  }
  if (v === "expenses") {
    const m = /^\d{4}-\d{2}$/.test(u.searchParams.get("m") || "") ? u.searchParams.get("m") : today.slice(0, 7);
    const last = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
    const [rows, recent] = await Promise.all([listExpenses(`${m}-01`, `${m}-${String(last).padStart(2, "0")}`), listExpenses(addDays(today, -400), today)]);
    return { month: m, today, rows, owed: recent.filter((e) => e.paidBy === "owner_personal" && !e.reimbursed).reduce((s, e) => s + e.amount, 0), recent: recent.slice(0, 400).map((e) => ({ paidTo: e.paidTo, category: e.category, paidBy: e.paidBy })) };
  }
  return { error: "Unknown view." };
}

async function exportCsv(o, u) {
  const from = u.searchParams.get("from") || "", to = u.searchParams.get("to") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || from > to) throw new Invalid("Choose a valid date range.");
  const { data } = await loadAll();
  const rows = [["Date", "Type", "Paid to / source", "Category", "Description", "Paid by", "Amount (INR)", "GST on bill (INR)", "Bill ref", "Vendor GSTIN"]];
  for (const e of data.expenses.filter((x) => x.date >= from && x.date <= to).sort((a, b) => a.date.localeCompare(b.date))) rows.push([e.date, "Expense", e.paidTo, CATEGORY_BY_ID[e.category]?.label, e.description, e.paidBy, rs(e.amount), rs(e.gstPaid), e.billRef || "", e.vendorGstin || ""]);
  for (const i of data.income.filter((x) => x.key >= from && x.key <= to).sort((a, b) => a.key.localeCompare(b.key))) rows.push([i.key, "Receipt", "Booking " + i.orderId, "", i.via, "", rs(i.amount), "", "", ""]);
  for (const r of data.refunds.filter((x) => x.key >= from && x.key <= to)) rows.push([r.key, "Refund", "", "", "", "", rs(-r.amount), "", "", ""]);
  for (const f of data.fees.filter((x) => x.key >= from && x.key <= to)) rows.push([f.key, "Gateway fee", "PayU", "Payment gateway fees", "", "", rs(f.amount), "", "", ""]);
  await trail(o, "export_csv", { from, to, rows: rows.length });
  return { csv: "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n"), filename: `amour-estilo-books-${from}-to-${to}.csv` };
}

/** Same call shape the Finance screens always used: fin(method, "/api/finance/...", body). Nothing here goes to a server. */
export async function localFin(method, url, body = {}) {
  try {
    const o = owner(), u = new URL(url, "http://local"), p = u.pathname.replace(/^\/api\/finance\/?/, "");
    const seg = p.split("/");
    if (method === "GET" && seg[0] === "data") return await view(o, u);
    if (method === "GET" && seg[0] === "export") return await exportCsv(o, u);
    if (seg[0] === "session") return { ok: true };            // nothing to close: there is no separate Finance session any more
    if (method === "POST" && seg[0] === "expenses") { const e = expenseInput(body), id = await addExpense(e, o); await trail(o, "expense_add", { id, amount: e.amount, category: e.category }); return { id }; }
    if (seg[0] === "expenses" && seg[1]) {
      if (!okId(seg[1])) throw new Invalid("Invalid request.");
      if (method === "PATCH") {
        if (Object.keys(body).length === 1 && "reimbursed" in body) await setReimbursed(seg[1], body.reimbursed === true);
        else await updateExpense(seg[1], expenseInput(body), o);
        await trail(o, "expense_edit", { id: seg[1] }); return { ok: true };
      }
      if (method === "DELETE") { await deleteExpense(seg[1], o); await trail(o, "expense_delete", { id: seg[1] }); return { ok: true }; }
    }
    if (method === "POST" && seg[0] === "bills" && !seg[1]) { const b = billInput(body), r = await addBill(b, o); await trail(o, "bill_add", { vendor: b.vendor, billNo: b.billNo, amount: b.amount, status: r.status }); return r; }
    if (method === "PATCH" && seg[0] === "bills" && seg[1]) {
      if (!okId(seg[1])) throw new Invalid("Invalid request.");
      const paidBy = String(body.paidBy || "");
      if (!PAYER_IDS.includes(paidBy)) throw new Invalid("Choose who paid.");
      const today = istKey(Date.now()), paidOn = /^\d{4}-\d{2}-\d{2}$/.test(String(body.paidOn || "")) && body.paidOn <= today ? body.paidOn : today;
      const expenseId = await payBill(seg[1], paidBy, paidOn, o);
      await trail(o, "bill_pay", { id: seg[1], expenseId }); return { ok: true, expenseId };
    }
    if (method === "POST" && seg[0] === "products" && !seg[1]) { const pr = productInput(body), id = await addProduct(pr, o); await trail(o, "product_add", { id, name: pr.name }); return { id }; }
    if (seg[0] === "products" && seg[1]) {
      if (!okId(seg[1])) throw new Invalid("Invalid request.");
      if (method === "PATCH") { await updateProduct(seg[1], productInput(body)); await trail(o, "product_edit", { id: seg[1] }); return { ok: true }; }
      if (method === "DELETE") { await archiveProduct(seg[1]); await trail(o, "product_archive", { id: seg[1] }); return { ok: true }; }
    }
    if (method === "POST" && seg[0] === "stock") { const m = stockInput(body), r = await moveStock(m, o); await trail(o, "stock_move", { product: m.productId, kind: m.kind, qty: m.qty }); return r; }
    if (method === "POST" && seg[0] === "settings") { await saveSettings(settingsInput(body)); await trail(o, "settings_save", {}); return { ok: true }; }
    throw Object.assign(new Error("Unknown request."), { status: 404 });
  } catch (e) {
    if (e?.status) throw e;
    if (e instanceof Invalid) throw Object.assign(new Error(e.message), { status: 422 });
    if (e?.code === "permission-denied" || /insufficient permissions/i.test(String(e?.message))) throw Object.assign(new Error("Finance is for the owner only."), { status: 403 });
    if (e?.code === "failed-precondition" && /index/i.test(String(e?.message))) throw Object.assign(new Error("Firebase needs an index for this page. Open the browser console, click the link Firebase prints, and create it."), { status: 500 });
    throw Object.assign(new Error(e?.message || "Something went wrong."), { status: e?.status || 500, code: e?.code });
  }
}
