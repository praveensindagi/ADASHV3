import { CATEGORY_BY_ID, PAYER_IDS, STOCK_KINDS } from "./constants.js";
import { gstinValid } from "./gstin.js";
import { cleanAttachment } from "./billReader.js";

// Strict, whitelist-only validation. Unknown fields are dropped; numbers are bounded; text is trimmed and
// length-limited. Every function returns clean data or throws {message} for the form to show.
export class Invalid extends Error {}
const bad = (m) => { throw new Invalid(m); };
const str = (v, max, { min = 0, label = "Value" } = {}) => {
  const s = String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (s.length < min) bad(`${label} is required.`);
  if (s.length > max) bad(`${label} is too long.`);
  return s;
};
export const paise = (v, { label = "Amount", min = 0, max = 100_00_00_000 } = {}) => {
  const n = typeof v === "number" ? v : Number(String(v ?? "").replace(/[,₹\s]/g, ""));
  if (!Number.isFinite(n)) bad(`${label} must be a number.`);
  const p = Math.round(n * 100);
  if (p < min || p > max) bad(`${label} is out of range.`);
  return p;
};
const intIn = (v, lo, hi, label) => { const n = Number(v); if (!Number.isInteger(n) || n < lo || n > hi) bad(`${label} must be a whole number from ${lo} to ${hi}.`); return n; };
const dateKey = (v, label = "Date") => {
  const s = String(v || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(Date.parse(s + "T00:00:00Z"))) bad(`${label} is not valid.`);
  const t = Date.parse(s + "T00:00:00Z"), now = Date.now();
  if (t < now - 4 * 365 * 864e5 || t > now + 2 * 864e5) bad(`${label} is out of range.`);
  return s;
};

export function expenseInput(b) {
  if (!b || typeof b !== "object") bad("Invalid request.");
  const category = String(b.category || "");
  if (!CATEGORY_BY_ID[category]) bad("Choose a category.");
  const payer = String(b.paidBy || "");
  if (!PAYER_IDS.includes(payer)) bad("Choose who paid.");
  const amount = paise(b.amount, { label: "Amount", min: 100 });
  const gstPaid = paise(b.gstPaid || 0, { label: "GST on the bill" });
  if (gstPaid > amount) bad("GST cannot be more than the amount.");
  const bookingId = String(b.bookingId || "").trim();
  if (bookingId && !/^[A-Za-z0-9_-]{6,40}$/.test(bookingId)) bad("Booking id is not valid.");
  return {
    date: dateKey(b.date), paidTo: str(b.paidTo, 80, { min: 1, label: "Paid to" }), category,
    description: str(b.description, 300, { label: "Description" }), amount, gstPaid, paidBy: payer,
    bookingId: bookingId || null, attachment: cleanAttachment(b.attachment), billRef: str(b.billRef, 60) || null, vendorGstin: /^[0-9A-Z]{15}$/.test(String(b.vendorGstin || "").toUpperCase()) ? String(b.vendorGstin).toUpperCase() : null,
  };
}
export function productInput(b) {
  if (!b || typeof b !== "object") bad("Invalid request.");
  const portions = intIn(b.portionsPerUnit ?? 1, 1, 1000, "Sessions per unit");
  return {
    step: intIn(b.step, 1, 5, "Step"), name: str(b.name, 80, { min: 1, label: "Product" }), type: str(b.type, 40, { label: "Type" }),
    sellsAt: paise(b.sellsAt || 0, { label: "Selling price" }), costPerUnit: paise(b.costPerUnit, { label: "Cost to you", min: 0 }),
    portionsPerUnit: portions, reorderAtUnits: intIn(b.reorderAtUnits ?? 1, 0, 10000, "Reorder level"),
    expiry: b.expiry ? dateKey(b.expiry, "Expiry").slice(0, 10) : null,
  };
}
export function stockInput(b) {
  if (!b || typeof b !== "object") bad("Invalid request.");
  const kind = String(b.kind || "");
  if (!STOCK_KINDS.includes(kind)) bad("Choose what happened.");
  const productId = String(b.productId || "");
  if (!/^[A-Za-z0-9]{10,40}$/.test(productId)) bad("Choose a product.");
  const qty = kind === "count" ? intIn(b.qty, 0, 1_000_000, "Quantity") : intIn(b.qty, 1, 1_000_000, "Quantity");
  const bookingId = String(b.bookingId || "").trim();
  if (bookingId && !/^[A-Za-z0-9_-]{6,40}$/.test(bookingId)) bad("Booking id is not valid.");
  return { kind, productId, qty, unitCost: b.unitCost !== undefined && b.unitCost !== "" ? paise(b.unitCost, { label: "Unit cost" }) : null, bookingId: bookingId || null, note: str(b.note, 200) };
}
export function settingsInput(b) {
  if (!b || typeof b !== "object") bad("Invalid request.");
  const budgets = {};
  for (const [k, v] of Object.entries(b.budgets || {})) {
    if (!CATEGORY_BY_ID[k]) continue;
    const p = paise(v || 0, { label: "Budget" });
    if (p > 0) budgets[k] = p;
  }
  return {
    openingBalance: paise(b.openingBalance || 0, { label: "Opening balance", min: -100_00_00_000 }),
    openingDate: b.openingDate ? dateKey(b.openingDate, "Opening date") : null,
    gstRegistered: b.gstRegistered === true, budgets,
  };
}

/** A vendor bill. Either already paid (becomes an expense) or to be paid later by dueDate (waits in finBills; cash basis counts it only when paid). */
export function billInput(b) {
  if (!b || typeof b !== "object") bad("Invalid request.");
  const category = String(b.category || "");
  if (!CATEGORY_BY_ID[category]) bad("Choose a category.");
  const amount = paise(b.amount, { label: "Amount", min: 100 });
  const gstPaid = paise(b.gstPaid || 0, { label: "GST on the bill" });
  if (gstPaid > amount) bad("GST cannot be more than the amount.");
  const gstin = String(b.vendorGstin || "").trim().toUpperCase();
  if (gstin && !gstinValid(gstin)) bad("That GSTIN doesn't look right. Check it against the bill.");
  if (gstPaid > 0 && !gstin) bad("Add the vendor's GSTIN for a bill that carries GST, or enter the GST as 0.");
  const payNow = b.payNow !== false;
  const date = dateKey(b.date, "Bill date");
  let dueDate = null;
  if (!payNow) {
    const s = String(b.dueDate || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(Date.parse(s + "T00:00:00Z"))) bad("Choose the date it is due.");
    if (s < date) bad("The due date cannot be before the bill date.");
    if (Date.parse(s + "T00:00:00Z") > Date.now() + 366 * 864e5) bad("The due date is too far away.");
    dueDate = s;
  }
  const payer = String(b.paidBy || "");
  if (payNow && !PAYER_IDS.includes(payer)) bad("Choose who paid.");
  return {
    payNow, date, dueDate, vendor: str(b.vendor, 80, { min: 1, label: "Vendor" }), billNo: str(b.billNo, 60, { min: 1, label: "Bill number" }), category,
    note: str(b.note, 300), amount, gstPaid, vendorGstin: gstin || null, paidBy: payNow ? payer : null, attachment: cleanAttachment(b.attachment),
  };
}
