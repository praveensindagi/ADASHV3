// Tax and compliance helpers for the owner's CA view. Pure functions: integer paise in, integer paise out.
// These are ESTIMATES to prepare the conversation with a chartered accountant, never a filing.
import { addDays, keyMs } from "./metrics.js";

export const GST_RATE = 0.18;
// Individual, new regime. Slab upper bounds in rupees; confirm the year's slabs and any rebate with your CA.
const SLABS = [[400000, 0], [800000, 0.05], [1200000, 0.1], [1600000, 0.15], [2000000, 0.2], [2400000, 0.25], [Infinity, 0.3]];
const REBATE_LIMIT = 1200000;

/** Income tax on a profit in paise, including 4% cess. Returns paise. */
export function incomeTax(profitPaise) {
  const p = Math.max(0, Math.round(profitPaise / 100));
  if (p <= REBATE_LIMIT) return 0;           // section 87A rebate; marginal relief just above the limit is not modelled
  let tax = 0, lo = 0;
  for (const [hi, r] of SLABS) { if (p > lo) tax += (Math.min(p, hi) - lo) * r; lo = hi; }
  return Math.round(tax * 1.04) * 100;
}

const INSTALMENTS = [["06-15", 0.15, "1st instalment"], ["09-15", 0.45, "2nd instalment"], ["12-15", 0.75, "3rd instalment"], ["03-15", 1, "4th instalment"]];
/** Advance tax, cumulative 15/45/75/100%. Not due when the year's tax is under ₹10,000. */
export function advanceTax(taxPaise, todayKey) {
  const fyYear = +(todayKey.slice(5, 7) >= "04" ? todayKey.slice(0, 4) : +todayKey.slice(0, 4) - 1);
  if (taxPaise < 10_000_00) return { due: false, rows: [] };
  let paid = 0;
  const rows = INSTALMENTS.map(([md, cum, label]) => {
    const date = `${md.startsWith("03") ? fyYear + 1 : fyYear}-${md}`, cumulative = Math.round(taxPaise * cum), amount = cumulative - paid;
    paid = cumulative;
    return { label, date, cumulativePct: cum, amount, past: date < todayKey };
  });
  return { due: true, rows };
}

const nextMonthDay = (todayKey, day) => { const [y, m] = todayKey.split("-").map(Number); let k = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`; if (k < todayKey) { const n = new Date(Date.UTC(y, m, 1)); k = `${n.getUTCFullYear()}-${String(n.getUTCMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`; } return k; };

/** What is due next, in date order. GST returns are listed only once registered. */
export function dueDates(todayKey, { gstRegistered = false, gst = null, advance = null } = {}) {
  const out = [];
  if (gstRegistered) {
    out.push({ date: nextMonthDay(todayKey, 11), title: "GSTR-1, outward supplies", note: "Monthly, for the previous month" });
    out.push({ date: nextMonthDay(todayKey, 20), title: "GSTR-3B, summary return and tax payment", note: "Monthly, for the previous month" });
  } else if (gst && !gst.over && gst.crossesOn) {
    out.push({ date: addDays(gst.crossesOn, 30), title: "Apply for GST registration", note: `Within 30 days of crossing the ₹20 lakh limit (expected around ${gst.crossesOn})` });
  } else if (gst?.over) {
    out.push({ date: todayKey, title: "Apply for GST registration now", note: "Turnover has crossed the ₹20 lakh services limit" });
  }
  for (const r of advance?.rows || []) if (!r.past) out.push({ date: r.date, title: `Advance tax, ${r.label}`, note: `Cumulative ${Math.round(r.cumulativePct * 100)}%` });
  const y = +todayKey.slice(0, 4), itr = `${todayKey > `${y}-07-31` ? y + 1 : y}-07-31`;
  out.push({ date: itr, title: "Income tax return", note: "For the financial year just ended, if accounts are not audited" });
  return out.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8);
}

/** Bills, GST paid on them (potential input credit once registered) and records missing a GST number. */
export function billSummary(expenses) {
  const live = expenses.filter((e) => !e.deleted);
  const withGst = live.filter((e) => e.gstPaid > 0);
  return {
    count: live.length,
    gstPaid: withGst.reduce((s, e) => s + e.gstPaid, 0),
    noBillNumber: live.filter((e) => !e.billRef),
    gstNoGstin: withGst.filter((e) => !e.vendorGstin),
    byMonth: Object.entries(withGst.reduce((m, e) => { const k = e.date.slice(0, 7); m[k] = (m[k] || 0) + e.gstPaid; return m; }, {})).sort(([a], [b]) => a.localeCompare(b)),
  };
}

/** GST collected inside a GST-inclusive revenue figure, when registered. */
export const outputGst = (revenuePaise) => Math.round((revenuePaise * GST_RATE) / (1 + GST_RATE));
export { keyMs };
