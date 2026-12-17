// Fixed vocabulary for the finance module. Every screen, form, validator and report reads from here, so
// totals always agree. All money in this module is stored as integer PAISE (1 rupee = 100 paise).
export const CATEGORIES = [
  { id: "products", label: "Products and consumables", type: "direct" },
  { id: "assistants", label: "Assistants and artists", type: "direct" },
  { id: "travel", label: "Travel and conveyance", type: "direct" },
  { id: "marketing", label: "Marketing and ads", type: "overhead" },
  { id: "content", label: "Content and photography", type: "overhead" },
  { id: "workspace", label: "Workspace and storage", type: "overhead" },
  { id: "software", label: "Software and subscriptions", type: "overhead" },
  { id: "professional", label: "Professional fees", type: "overhead" },
  { id: "learning", label: "Learning and training", type: "overhead" },
  { id: "packaging", label: "Packaging and gifting", type: "overhead" },
  { id: "phone", label: "Phone and internet", type: "overhead" },
  { id: "insurance", label: "Insurance", type: "overhead" },
  { id: "misc", label: "Miscellaneous", type: "overhead" },
  { id: "kit", label: "Kit and tools (capital)", type: "capital" },
];
export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
export const PAYERS = [
  { id: "business_upi", label: "Business UPI" },
  { id: "business_card", label: "Business card" },
  { id: "bank_transfer", label: "Bank transfer" },
  { id: "cash", label: "Cash" },
  { id: "owner_personal", label: "Paid personally (to reimburse)" },
];
export const PAYER_IDS = PAYERS.map((p) => p.id);
// The five steps of the bespoke experience, in the order clients choose them.
export const STEPS = [
  { n: 1, label: "Skin prep" }, { n: 2, label: "Base makeup" }, { n: 3, label: "Eyes" }, { n: 4, label: "Cheeks and glow" }, { n: 5, label: "Lips" },
];
export const STOCK_KINDS = ["receive", "use", "wastage", "count"];

export const GST_LIMIT_PAISE = 20_00_000 * 100;   // services: aggregate turnover limit, one financial year
export const DEPRECIATION_MONTHS = 36;
export const T = {                                  // thresholds used by the health checks
  grossMarginMin: 0.6, overheadMax: 0.35, marketingMax: 0.2, refundMax: 0.05, spikeFactor: 1.5, spikeMinPaise: 2_000 * 100,
  receiptAbovePaise: 2_000 * 100, runwayMonths: 3, gstWarn: 0.8,
};
