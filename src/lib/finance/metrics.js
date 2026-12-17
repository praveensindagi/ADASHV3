import { CATEGORIES, CATEGORY_BY_ID, DEPRECIATION_MONTHS, GST_LIMIT_PAISE, T } from "./constants.js";

// Pure functions: no database, no clock except what is passed in. Everything money-related is integer PAISE.
// Basis: CASH. Revenue is money actually received (minus refunds); costs are money actually paid out.
// That matches how a sole proprietor on a cash basis is taxed, and it never counts money that is only promised.
export const DAY = 864e5;
export const istKey = (ms) => new Date(ms + 19_800_000).toISOString().slice(0, 10);
export const keyMs = (k) => Date.parse(k + "T00:00:00Z");
export const addDays = (k, n) => new Date(keyMs(k) + n * DAY).toISOString().slice(0, 10);
export const monthOf = (k) => k.slice(0, 7);
export const daysInMonth = (ym) => new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7), 0)).getUTCDate();
export const monthStart = (k) => k.slice(0, 8) + "01";
export const fyStart = (k) => { const y = +k.slice(0, 4), m = +k.slice(5, 7); return `${m >= 4 ? y : y - 1}-04-01`; };
export const prevMonth = (ym, n = 1) => { let y = +ym.slice(0, 4), m = +ym.slice(5, 7) - n; while (m < 1) { m += 12; y -= 1; } while (m > 12) { m -= 12; y += 1; } return `${y}-${String(m).padStart(2, "0")}`; };
const inR = (k, from, to) => k >= from && k <= to;
const sum = (a, f = (x) => x) => a.reduce((s, x) => s + f(x), 0);
const ratio = (a, b) => (b > 0 ? a / b : null);

/** data = { income:[{key,amount,orderId}], refunds:[{key,amount}], fees:[{key,amount}], expenses:[{...}] } (all keys are IST dates) */
export function compute(data, from, to) {
  const live = data.expenses.filter((e) => !e.deleted && inR(e.date, from, to));
  const cashIn = sum(data.income.filter((i) => inR(i.key, from, to)), (i) => i.amount);
  const refunds = sum(data.refunds.filter((i) => inR(i.key, from, to)), (i) => i.amount);
  const fees = sum(data.fees.filter((i) => inR(i.key, from, to)), (i) => i.amount);
  const by = {};
  for (const c of CATEGORIES) by[c.id] = 0;
  for (const e of live) by[e.category] += e.amount;
  const direct = CATEGORIES.filter((c) => c.type === "direct").reduce((s, c) => s + by[c.id], 0) + fees;
  const overhead = CATEGORIES.filter((c) => c.type === "overhead").reduce((s, c) => s + by[c.id], 0);
  const capex = by.kit;
  // Straight-line depreciation of kit over 36 months, counted per day that overlaps the period.
  let depreciation = 0;
  for (const e of data.expenses.filter((x) => !x.deleted && x.category === "kit")) {
    const start = keyMs(e.date), end = start + DEPRECIATION_MONTHS * 30.4375 * DAY;
    const a = Math.max(start, keyMs(from)), b = Math.min(end, keyMs(to) + DAY);
    if (b > a) depreciation += Math.round((e.amount / (DEPRECIATION_MONTHS * 30.4375)) * ((b - a) / DAY));
  }
  const revenue = cashIn - refunds;
  const grossProfit = revenue - direct;
  const ebitda = grossProfit - overhead;
  const cashOut = sum(live, (e) => e.amount) + fees;
  return {
    from, to, cashIn, refunds, fees, revenue, direct, overhead, capex, depreciation, grossProfit, ebitda, netProfit: ebitda - depreciation,
    grossMargin: ratio(grossProfit, revenue), ebitdaMargin: ratio(ebitda, revenue), cashOut, netCash: cashIn - refunds - cashOut,
    byCategory: CATEGORIES.map((c) => ({ id: c.id, label: c.label, type: c.type, amount: by[c.id] })).concat([{ id: "gateway", label: "Payment gateway fees", type: "direct", amount: fees }]).filter((c) => c.amount > 0).sort((a, b) => b.amount - a.amount),
    expenseCount: live.length,
  };
}

export function monthlySeries(data, endKey, n = 12) {
  const end = monthOf(endKey), out = [];
  for (let i = n - 1; i >= 0; i--) {
    const ym = prevMonth(end, i), from = ym + "-01", to = ym + "-" + String(daysInMonth(ym)).padStart(2, "0");
    const m = compute(data, from, to);
    out.push({ month: ym, revenue: m.revenue, spend: m.cashOut, ebitda: m.ebitda, netCash: m.netCash, direct: m.direct, overhead: m.overhead });
  }
  return out;
}

export function runningBalance(data, settings, todayKey) {
  if (!settings?.openingDate) return null;
  const m = compute(data, settings.openingDate, todayKey);
  return settings.openingBalance + m.netCash;
}

export function gstTracker(data, todayKey, settings = {}) {
  const from = fyStart(todayKey);
  const m = compute(data, from, todayKey);
  const turnover = Math.max(0, m.revenue);
  const days = Math.max(1, Math.round((keyMs(todayKey) - keyMs(from)) / DAY) + 1);
  const recent = compute(data, addDays(todayKey, -59), todayKey).revenue / 60;      // last 60 days, a steadier pace than the year average
  const perDay = Math.max(recent, 0) || turnover / days;
  const left = GST_LIMIT_PAISE - turnover;
  const crossesOn = left <= 0 ? null : perDay > 0 ? addDays(todayKey, Math.ceil(left / perDay)) : null;
  const fyEnd = `${+from.slice(0, 4) + 1}-03-31`;
  return { from, turnover, limit: GST_LIMIT_PAISE, used: turnover / GST_LIMIT_PAISE, over: left <= 0, crossesOn: crossesOn && crossesOn <= fyEnd ? crossesOn : null, registered: Boolean(settings.gstRegistered) };
}

export function inventoryStatus(products) {
  const rows = products.filter((p) => !p.archived).map((p) => {
    const units = p.onHand / p.portionsPerUnit;
    const state = p.onHand <= 0 ? "out" : units <= p.reorderAtUnits ? "reorder" : "ok";
    return { ...p, units, state, sessionsLeft: p.onHand, valueAtCost: Math.round((p.onHand / p.portionsPerUnit) * p.costPerUnit) };
  });
  return { rows, out: rows.filter((r) => r.state === "out"), reorder: rows.filter((r) => r.state === "reorder"), value: sum(rows, (r) => r.valueAtCost) };
}

export function healthChecks(data, ctx) {
  const { todayKey, products = [], settings = {}, receivables = [], completedLast30 = 0 } = ctx;
  const mFrom = monthStart(todayKey), cur = compute(data, mFrom, todayKey);
  const l30 = compute(data, addDays(todayKey, -29), todayKey);
  const out = [];
  const add = (id, status, title, detail, fix) => out.push({ id, status, title, detail, fix: fix || null });
  const money = (p) => "₹" + Math.round(p / 100).toLocaleString("en-IN");
  const pct = (x) => Math.round(x * 100) + "%";

  // 1. Is spend being recorded at all?
  const recent = data.expenses.filter((e) => !e.deleted && e.date >= addDays(todayKey, -13));
  if (completedLast30 > 0 && recent.length === 0) add("data", "warn", "No costs recorded in 14 days", `${completedLast30} sessions were completed in the last 30 days, so costs are almost certainly missing and profit looks higher than it is.`, "Add expenses");
  // 2. Gross margin
  if (l30.revenue > 0 && l30.direct > 0) {
    const gm = l30.grossMargin;
    add("margin", gm >= T.grossMarginMin ? "ok" : gm >= T.grossMarginMin - 0.15 ? "warn" : "bad", gm >= T.grossMarginMin ? `Gross margin is healthy at ${pct(gm)}` : `Gross margin is ${pct(gm)}, below ${pct(T.grossMarginMin)}`, `Last 30 days: ${money(l30.revenue)} received, ${money(l30.direct)} spent directly on sessions.`, gm < T.grossMarginMin ? "Review pricing and direct costs" : null);
  }
  // 3. Overheads
  if (l30.revenue > 0) {
    const r = l30.overhead / l30.revenue;
    add("overhead", r <= T.overheadMax ? "ok" : r <= T.overheadMax + 0.15 ? "warn" : "bad", r <= T.overheadMax ? `Overheads are under control (${pct(r)} of revenue)` : `Overheads take ${pct(r)} of revenue`, `${money(l30.overhead)} of fixed costs against ${money(l30.revenue)} received in 30 days.`, r > T.overheadMax ? "See the biggest overhead lines" : null);
    const mk = (l30.byCategory.find((c) => c.id === "marketing")?.amount || 0) / l30.revenue;
    if (mk > T.marketingMax) add("marketing", "warn", `Marketing is ${pct(mk)} of revenue`, `Above the ${pct(T.marketingMax)} guide. Check which campaigns bring real bookings.`, "Open Meta Ads");
  }
  // 4. Cash this month vs last
  const prevM = prevMonth(monthOf(todayKey)), prev = compute(data, prevM + "-01", prevM + "-" + String(daysInMonth(prevM)).padStart(2, "0"));
  if (cur.cashIn > 0 || prev.cashIn > 0) {
    const pace = cur.netCash;
    add("cash", pace >= 0 ? "ok" : "warn", pace >= 0 ? `Cash is positive this month (${money(pace)})` : `More cash has gone out than come in this month (${money(pace)})`, `Last month: ${money(prev.netCash)} net. Cash is money received minus money paid, including kit purchases and refunds.`, null);
  }
  // 5. Spend spikes by category (what went wrong)
  const dim = daysInMonth(monthOf(todayKey)), day = +todayKey.slice(8, 10);
  for (const c of CATEGORIES.filter((x) => x.type !== "capital")) {
    const spent = cur.byCategory.find((b) => b.id === c.id)?.amount || 0;
    let avg = 0;
    for (let i = 1; i <= 3; i++) { const ym = prevMonth(monthOf(todayKey), i); avg += compute(data, ym + "-01", ym + "-" + String(daysInMonth(ym)).padStart(2, "0")).byCategory.find((b) => b.id === c.id)?.amount || 0; }
    avg /= 3;
    const pace = day >= 7 ? (spent * dim) / day : spent;
    if (avg > 0 && pace > avg * T.spikeFactor && pace - avg > T.spikeMinPaise) add(`spike-${c.id}`, "warn", `${c.label} is running ${Math.round((pace / avg - 1) * 100)}% above normal`, `${money(spent)} so far this month; the last three months averaged ${money(avg)} a month.`, "Check the entries");
  }
  // 6. Budgets
  for (const [id, budget] of Object.entries(settings.budgets || {})) {
    const spent = cur.byCategory.find((b) => b.id === id)?.amount || 0, u = spent / budget;
    if (u >= 1) add(`budget-${id}`, "bad", `${CATEGORY_BY_ID[id].label}: budget exceeded`, `${money(spent)} spent against a ${money(budget)} budget this month.`, "Review spending");
    else if (u >= 0.8) add(`budget-${id}`, "warn", `${CATEGORY_BY_ID[id].label}: ${pct(u)} of budget used`, `${money(spent)} of ${money(budget)}, with ${dim - day} days left.`, null);
  }
  // 7. Bills missing
  const noBill = data.expenses.filter((e) => !e.deleted && e.amount >= T.receiptAbovePaise && !e.billRef && e.date >= addDays(todayKey, -90));
  if (noBill.length) add("receipts", "warn", `${noBill.length} expense${noBill.length > 1 ? "s" : ""} over ₹2,000 without a bill reference`, `Worth ${money(sum(noBill, (e) => e.amount))}. Bills are needed for tax, and for GST credit after registration.`, "Add bill numbers");
  // 8. Owed to the owner
  const owed = data.expenses.filter((e) => !e.deleted && e.paidBy === "owner_personal" && !e.reimbursed);
  if (owed.length) add("reimburse", "warn", `${money(sum(owed, (e) => e.amount))} paid personally, not yet reimbursed`, `${owed.length} expense${owed.length > 1 ? "s were" : " was"} paid from your own pocket.`, "Reimburse yourself");
  // 9. Refunds
  const r30 = l30.cashIn > 0 ? l30.refunds / l30.cashIn : 0;
  if (r30 > T.refundMax) add("refunds", "warn", `Refunds are ${pct(r30)} of money received`, `${money(l30.refunds)} refunded in 30 days.`, null);
  // 10. Inventory
  const inv = inventoryStatus(products);
  if (inv.out.length) add("stock-out", "bad", `${inv.out.length} product${inv.out.length > 1 ? "s" : ""} out of stock`, inv.out.slice(0, 4).map((p) => p.name).join(", "), "Reorder");
  if (inv.reorder.length) add("stock-low", "warn", `${inv.reorder.length} product${inv.reorder.length > 1 ? "s" : ""} at the reorder level`, inv.reorder.slice(0, 4).map((p) => p.name).join(", "), "Reorder");
  if (!inv.out.length && !inv.reorder.length && inv.rows.length) add("stock-ok", "ok", "Stock levels are fine", `${inv.rows.length} products tracked, ${money(inv.value)} at cost.`, null);
  // 11. Runway
  const bal = runningBalance(data, settings, todayKey);
  if (bal !== null) {
    const burn = compute(data, addDays(todayKey, -89), todayKey);
    const monthlyFixed = (burn.overhead + 0) / 3;
    if (monthlyFixed > 0) { const months = bal / monthlyFixed; add("runway", months >= T.runwayMonths ? "ok" : months >= 1.5 ? "warn" : "bad", `Cash covers ${months.toFixed(1)} months of overheads`, `Balance ${money(bal)} against about ${money(monthlyFixed)} of overheads a month.`, null); }
  }
  // 12. GST limit
  const g = gstTracker(data, todayKey, settings);
  if (!g.registered) {
    if (g.over) add("gst", "bad", "Turnover has passed the GST limit", `${money(g.turnover)} this financial year against ₹20,00,000. Registration is due within 30 days of crossing it.`, "Talk to your CA now");
    else if (g.used >= T.gstWarn) add("gst", "warn", `${pct(g.used)} of the GST limit used`, `${money(g.turnover)} of ₹20,00,000${g.crossesOn ? `. At this pace you cross it around ${g.crossesOn}.` : "."}`, "Prepare to register");
  }
  // 13. Money owed to you
  if (receivables.length) add("receivable", "ok", `${money(sum(receivables, (r) => r.balance))} to collect from ${receivables.length} upcoming booking${receivables.length > 1 ? "s" : ""}`, "Balances due before the sessions.", null);
  return out;
}

export function projections(data, todayKey, receivables = []) {
  const win = 90, m = compute(data, addDays(todayKey, -(win - 1)), todayKey);
  const rev = m.revenue / win, cost = (m.direct + m.overhead) / win;
  const row = (days) => ({ days, revenue: Math.round(rev * days), spend: Math.round(cost * days), ebitda: Math.round((rev - cost) * days) });
  return { basis: "Run-rate of the last 90 days. Seasonality is not applied, so treat wedding-season months as higher.", week: row(7), month: row(30), year: row(365), toCollect: sum(receivables, (r) => r.balance), based: m.revenue > 0 };
}

/** Per look: completed sessions, revenue, linked direct cost, contribution, margin, ROI. */
export function unitEconomics(bookings, expenses, stockUseCostByBooking = {}, feeRate = 0.0236) {
  const costByBooking = {};
  for (const e of expenses) if (!e.deleted && e.bookingId && CATEGORY_BY_ID[e.category]?.type === "direct") costByBooking[e.bookingId] = (costByBooking[e.bookingId] || 0) + e.amount;
  const looks = {};
  for (const b of bookings) {
    const k = b.look || b.service || "Other";
    const l = (looks[k] ||= { look: k, sessions: 0, revenue: 0, linked: 0, stock: 0, fees: 0 });
    l.sessions += 1; l.revenue += b.value;
    l.linked += costByBooking[b.id] || 0; l.stock += stockUseCostByBooking[b.id] || 0; l.fees += Math.round(b.value * feeRate);
  }
  const rows = Object.values(looks).map((l) => {
    const direct = l.linked + l.stock + l.fees, contribution = l.revenue - direct;
    return { ...l, direct, contribution, margin: ratio(contribution, l.revenue), roi: ratio(contribution, direct), perSession: l.sessions ? Math.round(l.revenue / l.sessions) : 0, contributionPerSession: l.sessions ? Math.round(contribution / l.sessions) : 0 };
  }).sort((a, b) => b.revenue - a.revenue);
  const t = rows.reduce((a, r) => ({ sessions: a.sessions + r.sessions, revenue: a.revenue + r.revenue, direct: a.direct + r.direct, contribution: a.contribution + r.contribution }), { sessions: 0, revenue: 0, direct: 0, contribution: 0 });
  return { rows, total: { ...t, margin: ratio(t.contribution, t.revenue), roi: ratio(t.contribution, t.direct) } };
}
