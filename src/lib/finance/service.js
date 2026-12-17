import { loadLiveMoney, loadCompletedSessions } from "./income";
import { listExpenses, listProducts, getSettings, stockUseCostByBooking } from "./store";
import { incomeTax, advanceTax, dueDates, billSummary, outputGst } from "./ca";
import { compute, monthlySeries, healthChecks, projections, gstTracker, inventoryStatus, unitEconomics, istKey, addDays, monthStart, fyStart, runningBalance } from "./metrics";

// One call gathers live money + manual entries and returns every number the pages show.
export async function loadAll(now = Date.now()) {
  const todayKey = istKey(now), from = addDays(todayKey, -800);
  const [money, expenses, products, settings] = await Promise.all([loadLiveMoney(now), listExpenses(from, todayKey), listProducts(), getSettings()]);
  return { todayKey, money, expenses, products, settings, data: { income: money.income, refunds: money.refunds, fees: money.fees, expenses } };
}

export async function overview(now = Date.now()) {
  const a = await loadAll(now), { todayKey, data, settings, products, money } = a;
  const completed = await loadCompletedSessions(addDays(todayKey, -400));
  const completedLast30 = completed.filter((c) => c.dateKey >= addDays(todayKey, -29)).length;
  const periods = {
    month: compute(data, monthStart(todayKey), todayKey), last30: compute(data, addDays(todayKey, -29), todayKey), fy: compute(data, fyStart(todayKey), todayKey),
  };
  const checks = healthChecks(data, { todayKey, products, settings, receivables: money.receivables, completedLast30 });
  return {
    todayKey, periods, series: monthlySeries(data, todayKey, 12), checks, gst: gstTracker(data, todayKey, settings),
    projections: projections(data, todayKey, money.receivables), inventory: inventoryStatus(products), balance: runningBalance(data, settings, todayKey),
    receivables: money.receivables.sort((x, y) => x.dateKey.localeCompare(y.dateKey)).slice(0, 8), settings,
  };
}

export async function economics(now = Date.now()) {
  const todayKey = istKey(now), from = addDays(todayKey, -400);
  const [completed, expenses, useCost] = await Promise.all([loadCompletedSessions(from), listExpenses(from, todayKey), stockUseCostByBooking(from)]);
  return { todayKey, ...unitEconomics(completed, expenses, useCost), sessions: completed.slice(0, 60) };
}

// Tax and compliance view. Estimates only; the page says so.
export async function caView(now = Date.now()) {
  const o = await overview(now), a = await loadAll(now), todayKey = o.todayKey;
  const fy = o.periods.fy, from = o.gst.from;
  const daysLeft = Math.max(0, Math.round((Date.parse(`${+from.slice(0, 4) + 1}-03-31T00:00:00Z`) - Date.parse(todayKey + "T00:00:00Z")) / 86400000));
  const perDay = o.projections.month.ebitda / 30;
  const projectedProfit = fy.ebitda - fy.depreciation + Math.max(0, perDay) * daysLeft;
  const tax = incomeTax(projectedProfit), advance = advanceTax(tax, todayKey);
  const bills = billSummary(a.expenses.filter((e) => e.date >= from));
  return { ...o, tax, projectedProfit, advance, bills, outputGst: o.gst.registered ? outputGst(fy.revenue) : 0, due: dueDates(todayKey, { gstRegistered: o.gst.registered, gst: o.gst, advance }) };
}
