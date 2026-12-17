/**
 * pricingPure.js
 * The prices the admin can change from the dashboard (Firestore: config/pricing). No imports, so the website,
 * the payment routes and the dashboard all share this one file (a copy lives in the dashboard).
 * Defaults equal the values in bookingConfig.js; a test keeps the two in step.
 */
export const SERVICE_NAMES = [
  'Bridal', 'Engagement', 'Reception', 'Haldi & Mehendi', 'Sangeet',
  'Birthday', 'Anniversary', 'Cocktail Night', 'Family Function',
  'Photoshoot', 'Runway & Fashion Week',
];
export const SERVICE_GROUPS = {
  Wedding: ['Bridal', 'Engagement', 'Reception', 'Haldi & Mehendi', 'Sangeet'],
  Party: ['Birthday', 'Anniversary', 'Cocktail Night', 'Family Function'],
  Editorial: ['Photoshoot', 'Runway & Fashion Week'],
};

export const DEFAULT_PRICING = {
  version: 0,
  servicePrices: Object.fromEntries(SERVICE_NAMES.map(n => [n, 24999])),
  addons: { consultation: 0, trial: 5000 },
  multiLookMin: 3,
  multiLookSaving: 2000,
  priveReward: 5000,
  referralDiscount: 500,
  advancePercent: 30,
  demandCharges: { ka: 2500, india: 5000, abroad: 25000 },
};

// Allowed ranges. The dashboard and the server both refuse anything outside them.
export const LIMITS = {
  price: [0, 500000], multiLookMin: [2, 10], money: [0, 100000], travel: [0, 500000], advancePercent: [10, 100],
};

const whole = (v, fallback, [lo, hi]) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= lo && n <= hi ? n : fallback;
};

/** Anything stored (or missing, or damaged) becomes a complete, safe pricing object. Never throws. */
export function normalizePricing(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const d = DEFAULT_PRICING;
  const sp = r.servicePrices && typeof r.servicePrices === 'object' ? r.servicePrices : {};
  const ad = r.addons && typeof r.addons === 'object' ? r.addons : {};
  const dc = r.demandCharges && typeof r.demandCharges === 'object' ? r.demandCharges : {};
  return {
    version: whole(r.version, 0, [0, 1e9]),
    servicePrices: Object.fromEntries(SERVICE_NAMES.map(n => [n, whole(sp[n], d.servicePrices[n], LIMITS.price)])),
    addons: { consultation: whole(ad.consultation, d.addons.consultation, LIMITS.price), trial: whole(ad.trial, d.addons.trial, LIMITS.price) },
    multiLookMin: whole(r.multiLookMin, d.multiLookMin, LIMITS.multiLookMin),
    multiLookSaving: whole(r.multiLookSaving, d.multiLookSaving, LIMITS.money),
    priveReward: whole(r.priveReward, d.priveReward, LIMITS.money),
    referralDiscount: whole(r.referralDiscount, d.referralDiscount, LIMITS.money),
    advancePercent: whole(r.advancePercent, d.advancePercent, LIMITS.advancePercent),
    demandCharges: { ka: whole(dc.ka, d.demandCharges.ka, LIMITS.travel), india: whole(dc.india, d.demandCharges.india, LIMITS.travel), abroad: whole(dc.abroad, d.demandCharges.abroad, LIMITS.travel) },
  };
}

/** Strict check for what the admin submits. Returns { ok, pricing } or { ok:false, error }. */
export function validatePricing(input) {
  if (!input || typeof input !== 'object') return { ok: false, error: 'Nothing to save.' };
  const bad = (label, v, [lo, hi]) => {
    const n = Number(v);
    return !Number.isFinite(n) || Math.round(n) !== n || n < lo || n > hi ? `${label} must be a whole number from ${lo.toLocaleString('en-IN')} to ${hi.toLocaleString('en-IN')}.` : '';
  };
  const checks = [];
  SERVICE_NAMES.forEach(n => checks.push(bad(`${n} price`, input.servicePrices?.[n], LIMITS.price)));
  checks.push(bad('Consultation price', input.addons?.consultation, LIMITS.price), bad('Trial price', input.addons?.trial, LIMITS.price));
  checks.push(bad('Makeups for the multi-look saving', input.multiLookMin, LIMITS.multiLookMin), bad('Multi-look saving', input.multiLookSaving, LIMITS.money));
  checks.push(bad('Privé reward', input.priveReward, LIMITS.money), bad('Referral discount', input.referralDiscount, LIMITS.money));
  checks.push(bad('Advance percentage', input.advancePercent, LIMITS.advancePercent));
  ['ka', 'india', 'abroad'].forEach(k => checks.push(bad('Travel charge', input.demandCharges?.[k], LIMITS.travel)));
  const error = checks.find(Boolean);
  if (error) return { ok: false, error };
  return { ok: true, pricing: normalizePricing(input) };
}

const LABELS = { consultation: 'Consultation', trial: 'Trial', ka: 'Travel, within Karnataka', india: 'Travel, outside Karnataka', abroad: 'Travel, outside India' };
/** What changed between two pricing objects: [{ label, from, to }]. */
export function diffPricing(a, b) {
  const out = [];
  const push = (label, from, to) => { if (from !== to) out.push({ label, from, to }); };
  SERVICE_NAMES.forEach(n => push(n, a.servicePrices[n], b.servicePrices[n]));
  ['consultation', 'trial'].forEach(k => push(LABELS[k], a.addons[k], b.addons[k]));
  push('Makeups for multi-look saving', a.multiLookMin, b.multiLookMin);
  push('Multi-look saving', a.multiLookSaving, b.multiLookSaving);
  push('Privé reward', a.priveReward, b.priveReward);
  push('Referral discount', a.referralDiscount, b.referralDiscount);
  push('Advance percentage', a.advancePercent, b.advancePercent);
  ['ka', 'india', 'abroad'].forEach(k => push(LABELS[k], a.demandCharges[k], b.demandCharges[k]));
  return out;
}
