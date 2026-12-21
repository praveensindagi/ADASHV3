// Muse money rules. Pure functions: integer paise and basis points (1% = 100 bp) in, integer paise out. No floating point money.
// The dashboard is the single source of truth. The member portal only shows what is saved from here.
//
// A model earns three things in a month:
//   1. a share of the Muse pool   = pool % of the month's net sales, split between the brand ambassadors (m.ambassador) only
//   2. her promo code             = promo % of the net of bookings made with her own code
//   3. referrals                  = a fixed amount for each person she referred who booked (counted by the studio)
// Only CLEARED bookings count (session done and paid in full). Open bookings are shown as "processing" estimates.

export const DEFAULT_MUSE = {
  poolBp: 1000,          // 10% of net sales, shared between brand ambassadors only (models do not share in it)
  split: "set",          // "set" = shares set by the studio, "equal" = same for every active model
  gstPct: 18,            // prices on the website include GST; net = gross / 1.18
  promoBp: 1000,         // 10% of the net of bookings made with her own code
  referralPaise: 50000,  // Rs 500 for each referral who booked
  payoutDay: 10,         // bookings cleared in month M are paid on this day of month M+1
  shootsPerYear: 2,
  discountPct: 40,
};

const int = (v, d = 0) => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : d);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function normalizeMuse(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const d = DEFAULT_MUSE;
  return {
    poolBp: clamp(int(r.poolBp, d.poolBp), 0, 5000),
    split: r.split === "equal" ? "equal" : "set",
    gstPct: clamp(int(r.gstPct, d.gstPct), 0, 40),
    promoBp: clamp(int(r.promoBp, d.promoBp), 0, 3000),
    referralPaise: clamp(int(r.referralPaise, d.referralPaise), 0, 5_000_000),
    payoutDay: clamp(int(r.payoutDay, d.payoutDay), 1, 28),
    shootsPerYear: clamp(int(r.shootsPerYear, d.shootsPerYear), 0, 24),
    discountPct: clamp(int(r.discountPct, d.discountPct), 0, 100),
  };
}

export function validateMuse(cfg) {
  const c = normalizeMuse(cfg);
  if (c.poolBp < 0 || c.poolBp > 5000) return { ok: false, error: "The pool can be between 0% and 50% of net sales." };
  return { ok: true, value: c };
}

// ---------- month helpers ----------
export const monthOf = (iso) => String(iso || "").slice(0, 7);
export const isMonth = (m) => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(m));
export const nextMonth = (m) => { const [y, mo] = m.split("-").map(Number); return mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, "0")}`; };
export const payDate = (m, payoutDay) => `${nextMonth(m)}-${String(payoutDay).padStart(2, "0")}`;

// ---------- the basic money lines ----------
/** Net (without GST) of an amount that includes GST. Half up, once per line. Gross and result in paise. */
export const netPaise = (grossPaise, gstPct) => Math.round((grossPaise * 100) / (100 + gstPct));
/** The pool of a month. */
export const poolPaise = (netTotalPaise, poolBp) => Math.round((netTotalPaise * poolBp) / 10000);

/** Splits a total across weights so the parts add up to the total exactly (largest remainder). Weights are non-negative integers. */
export function distribute(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (!sum || !total) return weights.map(() => 0);
  const raw = weights.map((w) => (total * w) / sum);
  const out = raw.map(Math.floor);
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; left > 0 && k < order.length; k++, left--) out[order[k][1]] += 1;
  return out;
}

// ---------- models and shares ----------
/** A model counts in a month when she is active and joined in or before it, and has not been paused from it. */
export const inPool = (m, month) => m.ambassador === true && m.status !== "invited" && (m.fromMonth || "0000-00") <= month && !(m.pausedFrom && m.pausedFrom <= month);

/** With "set" shares they must add up to exactly 100% (10000 bp). With "equal" there is nothing to check. */
export function validateShares(models, month, split) {
  const live = models.filter((m) => inPool(m, month));
  if (!live.length) return { ok: true, total: 0, left: 0, count: 0 };   // no ambassadors, nothing to share
  if (split === "equal") return { ok: true, total: 10000, left: 0, count: live.length };
  const total = live.reduce((a, m) => a + int(m.shareBp), 0);
  const left = 10000 - total;
  return { ok: left === 0, total, left, count: live.length, error: left === 0 ? "" : left > 0 ? `${(left / 100).toFixed(2).replace(/\.00$/, "")}% of the pool is not given to anyone yet.` : `The shares are ${(-left / 100).toFixed(2).replace(/\.00$/, "")}% over 100%.` };
}

/** Each live model's part of a pool amount. Returns { modelId: paise }. */
export function splitPool(pool, models, month, split) {
  const live = models.filter((m) => inPool(m, month));
  const w = live.map((m) => (split === "equal" ? 1 : Math.max(0, int(m.shareBp))));
  const parts = distribute(pool, w);
  return Object.fromEntries(live.map((m, i) => [m.id, parts[i]]));
}

// ---------- bookings ----------
// A booking record comes from the dashboard (BookingRecord). This is the only place that decides what a booking is worth to Muse.
/** "cleared" when the session is done and fully paid; "processing" when it is still on its way; null when it earns nothing. */
export function bookingState(b) {
  const st = String(b.status || "");
  if (st === "Cancelled") return null;
  const total = Math.max(0, int(b.totalDue) || int(b.amount));
  const paid = Math.max(0, int(b.amountPaid) || (b.paid ? total : 0));
  if (st === "Completed" && total > 0 && paid >= total && int(b.balanceDue) <= 0) return "cleared";
  if (st === "Confirmed" || st === "Completed" || st === "Pending") return st === "Pending" && !paid ? null : "processing";
  return null;
}
/** What the booking is worth, gross, in paise (what the client pays, with GST). */
export const grossOf = (b) => Math.max(0, (int(b.totalDue) || int(b.amount)) * 100);

/**
 * One month of Muse.
 *  bookings: BookingRecord-like { id, status, date, totalDue, amount, amountPaid, balanceDue, paid, partnerCode, refundAmount, refundedAt }
 *  clearedBefore: ids that were counted as cleared in an earlier closed month (so a later refund becomes an adjustment)
 *  referrals: { modelId: how many referrals booked this month } entered by the studio
 */
export function buildMonth({ month, bookings, models, cfg, referrals = {}, clearedBefore = [] }) {
  const c = normalizeMuse(cfg);
  const dayNet = new Map();
  const clearedIds = [];
  let net = 0, procNet = 0;
  const promoNet = {}, promoCount = {}, promoAmt = {}, procPromoAmt = {};
  const codeOf = new Map(models.filter((m) => m.code).map((m) => [String(m.code).toUpperCase(), m.id]));

  for (const b of bookings) {
    const st = bookingState(b);
    if (!st) continue;
    const n = netPaise(grossOf(b), c.gstPct);
    const owner = codeOf.get(String(b.partnerCode || "").toUpperCase());
    if (st === "cleared" && monthOf(b.date) === month) {
      net += n; clearedIds.push(b.id);
      dayNet.set(b.date, (dayNet.get(b.date) || 0) + n);
      if (owner) { promoNet[owner] = (promoNet[owner] || 0) + n; promoCount[owner] = (promoCount[owner] || 0) + 1; promoAmt[owner] = (promoAmt[owner] || 0) + Math.round((n * c.promoBp) / 10000); }
    } else if (st === "processing" && monthOf(b.date) === month) {
      procNet += n;
      if (owner) procPromoAmt[owner] = (procPromoAmt[owner] || 0) + Math.round((n * c.promoBp) / 10000);
    }
  }
  // A booking that was counted in an earlier closed month and is refunded in this month takes its money back out of this month.
  let adjustment = 0;
  const before = new Set(clearedBefore);
  for (const b of bookings) {
    if (!before.has(b.id) || monthOf(b.date) === month) continue;
    if (String(b.status) === "Cancelled" && int(b.refundAmount) > 0 && monthOf(new Date(int(b.refundedAt)).toISOString()) === month) adjustment -= netPaise(int(b.refundAmount) * 100, c.gstPct);
  }
  const netTotal = Math.max(0, net + adjustment);
  const pool = poolPaise(netTotal, c.poolBp);
  const procPool = poolPaise(procNet, c.poolBp);
  const shares = splitPool(pool, models, month, c.split);
  const procShares = splitPool(procPool, models, month, c.split);
  const dayList = [...dayNet.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([date, n]) => ({ date, netPaise: n }));

  const lines = {};
  for (const m of models.filter((x) => inPool(x, month) || promoNet[x.id])) {
    const poolPart = shares[m.id] || 0;
    // The model's day rows add up to her month pool exactly.
    const dayParts = distribute(poolPart, dayList.map((d) => d.netPaise));
    const refs = Math.max(0, int(referrals[m.id]));
    const promo = promoAmt[m.id] || 0;
    const refPaise = refs * c.referralPaise;
    lines[m.id] = {
      pool: poolPart, promo, referral: refPaise, total: poolPart + promo + refPaise,
      promoBookings: promoCount[m.id] || 0, promoNet: promoNet[m.id] || 0, referrals: refs,
      processing: (procShares[m.id] || 0) + (procPromoAmt[m.id] || 0), processingPool: procShares[m.id] || 0, processingPromo: procPromoAmt[m.id] || 0,
      days: dayList.map((d, i) => ({ date: d.date, pool: dayParts[i] })).filter((d) => d.pool > 0),
    };
  }
  return { month, netPaise: netTotal, adjustmentPaise: adjustment, poolPaise: pool, processingNetPaise: procNet, processingPoolPaise: procPool, days: dayList, clearedIds, lines, totalPaise: Object.values(lines).reduce((a, l) => a + l.total, 0) };
}

/** Checks a month's snapshot the way the server will before it saves it: the lines must add up to the pool. */
export function checkMonth(s, cfg) {
  const c = normalizeMuse(cfg);
  if (!s || !isMonth(s.month)) return { ok: false, error: "That month is not valid." };
  if (s.poolPaise !== poolPaise(s.netPaise, c.poolBp)) return { ok: false, error: "The pool does not equal the pool % of net sales." };
  const lines = Object.values(s.lines || {});
  const pools = lines.reduce((a, l) => a + l.pool, 0);
  if (lines.length && pools !== s.poolPaise) return { ok: false, error: "The models' pool shares do not add up to the pool." };
  for (const l of lines) if (l.total !== l.pool + l.promo + l.referral) return { ok: false, error: "A model's total is wrong." };
  return { ok: true };
}

// ---------- shoots ----------
export const SHOOT_STATES = ["draft", "published", "approved", "shot", "delivered"];
/** The state shown to everyone: derived from what has happened, never typed in. */
export function shootState(s) {
  if (s.deliveredAt) return "delivered";
  if (s.shotAt) return "shot";
  if (!s.published) return "draft";
  return moodApproved(s) ? "approved" : "published";
}
export const latestMood = (s) => (s.mood || []).reduce((a, v) => (!a || v.v > a.v ? v : a), null);
/** Approved only when every called model has approved the latest version. */
export function moodApproved(s) {
  const l = latestMood(s);
  if (!l || !(s.calledIds || []).length) return false;
  return s.calledIds.every((id) => { const a = (s.answers || {})[id]; return a && a.v === l.v && a.answer === "approved"; });
}
/** Shoots used in the 12 months from the agreement date. Only shoots marked as shot count. */
export function shootsLeft(model, shoots, cfg, nowMs) {
  const c = normalizeMuse(cfg);
  const start = model.agreementAt ? Date.parse(model.agreementAt) : 0;
  if (!start) return c.shootsPerYear;
  const years = Math.max(0, Math.floor((nowMs - start) / (365.25 * 86_400_000)));
  const from = start + years * 365.25 * 86_400_000, to = from + 365.25 * 86_400_000;
  const used = shoots.filter((s) => (s.calledIds || []).includes(model.id) && s.shotAt && s.shotAt >= from && s.shotAt < to).length;
  return Math.max(0, c.shootsPerYear - used);
}

// ---------- profile ----------
export const PROFILE_ITEMS = ["details", "look", "measurements", "agreement", "id", "bank"];
/** The checklist a model and the studio both see. */
export function profileChecklist(m) {
  const p = m.profile || {};
  const me = p.measurements || {};
  return {
    details: Boolean(p.fullName && p.dob),
    look: Boolean(p.skinTone),
    measurements: ["height", "bust", "waist", "hips", "dress", "shoe"].every((k) => me[k]),
    agreement: Boolean(m.agreementAt),
    id: Boolean(m.idChecked),
    bank: Boolean(m.bank && m.bank.last4),
  };
}
export const checklistDone = (m) => Object.values(profileChecklist(m)).filter(Boolean).length;

// ---------- payouts ----------
/** A payout line may be marked paid only when the month is closed and she has bank details. */
export function canPay(month, model) {
  if (!month || !month.closed) return { ok: false, error: "Close the month first." };
  if (!(model.bank && model.bank.last4)) return { ok: false, error: "She has not added her bank details." };
  return { ok: true };
}
/** Private numbers shown masked. */
export const maskAccount = (n) => { const s = String(n || "").replace(/\D/g, ""); return s.length > 4 ? "•".repeat(s.length - 4) + s.slice(-4) : s; };
