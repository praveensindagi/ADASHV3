import { db as clientDb } from "@/lib/finance/clientDb";
import { istKey } from "./metrics";

// INCOME COMES FROM THE LIVE BOOKING DATA: nothing is typed in by hand. Money in = every payment recorded on an order
// (online PayU payments and any payment the team records by hand). Refunds and gateway fees come from the payments
// collection. All amounts are converted from rupees to integer paise here.
const p100 = (r) => Math.round((Number(r) || 0) * 100);
const ms = (t) => (t?.toMillis ? t.toMillis() : typeof t === "number" ? t : t?._seconds ? t._seconds * 1000 : 0);
const LOOKBACK_DAYS = 800;

export async function loadLiveMoney(now = Date.now()) {
  const db = clientDb();
  const since = new Date(now - LOOKBACK_DAYS * 864e5);
  const [orders, payments] = await Promise.all([
    db.collection("orders").where("createdAt", ">=", since).orderBy("createdAt", "desc").limit(4000).get(),
    db.collection("payments").where("status", "in", ["captured", "refunded"]).limit(6000).get(),
  ]);
  const income = [], receivables = [];
  for (const d of orders.docs) {
    const o = d.data();
    if (["cancelled", "canceled"].includes(String(o.status || "").toLowerCase())) { /* money may still have been received: kept as income; refunds net it off */ }
    for (const p of Array.isArray(o.payments) ? o.payments : []) {
      const t = ms(p.at) || ms(o.paidAt) || ms(o.createdAt);
      if (p.amount > 0 && t) income.push({ key: istKey(t), amount: p100(p.amount), orderId: d.id, via: p.reference ? "online" : "recorded" });
    }
    if (!Array.isArray(o.payments) && o.amountPaid > 0) income.push({ key: istKey(ms(o.paidAt) || ms(o.createdAt)), amount: p100(o.amountPaid), orderId: d.id, via: "online" });
    const balance = p100(o.balanceDue);
    const live = !["cancelled", "canceled", "completed"].includes(String(o.status || "").toLowerCase());
    if (balance > 0 && live && (o.dateKeys || []).some((k) => k >= istKey(now))) receivables.push({ orderId: d.id, balance, dateKey: [...o.dateKeys].sort()[0], name: o.fullName || "" });
  }
  const refunds = [], fees = [];
  for (const d of payments.docs) {
    const p = d.data();
    if (p.purpose === "giftcard") { const t = ms(p.capturedAt); if (t) income.push({ key: istKey(t), amount: p100(p.amount), orderId: d.id, via: "gift" }); }
    if (p.status === "captured" && p.fee > 0) { const t = ms(p.capturedAt); if (t) fees.push({ key: istKey(t), amount: p100(p.fee) }); }
    if (p.refundedAmount > 0) { const t = ms(p.updatedAt); if (t) refunds.push({ key: istKey(t), amount: p100(p.refundedAmount) }); }
  }
  return { income, refunds, fees, receivables };
}

/** Completed sessions with what each was worth. Used for unit economics. */
export async function loadCompletedSessions(fromKey) {
  const s = await clientDb().collection("bookings").where("status", "==", "completed").limit(4000).get();
  return s.docs.map((d) => {
    const b = d.data();
    const value = p100(b.eventShare ?? b.totalDue ?? b.bookingFee);
    return { id: d.id, look: b.look || b.category || "", service: b.service || "", dateKey: b.dateKey || (b.dateKeys || [])[0] || "", value };
  }).filter((b) => b.dateKey >= fromKey && b.value > 0);
}
