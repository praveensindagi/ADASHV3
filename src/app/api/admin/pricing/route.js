import { adminDb, FieldValue } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { DEFAULT_PRICING, normalizePricing, validatePricing, diffPricing } from "@/lib/pricingPure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONFIG = () => adminDb().collection("config").doc("pricing");
const HISTORY = () => adminDb().collection("pricingHistory");

// GET: the live prices, who last changed them, and the last 30 changes.
export async function GET(request) {
  try {
    await requireStaff(request);
    const [cur, hist] = await Promise.all([CONFIG().get(), HISTORY().orderBy("at", "desc").limit(30).get()]);
    const d = cur.exists ? cur.data() : null;
    return json({
      pricing: normalizePricing(d), saved: Boolean(d), updatedAt: d?.updatedAt || 0, updatedBy: d?.updatedBy || "",
      history: hist.docs.map((h) => { const x = h.data(); return { id: h.id, at: x.at || 0, by: x.by || "", note: x.note || "", version: x.version || 0, restored: x.restored || 0, changes: x.changes || [] }; }),
    });
  } catch (e) { return errorResponse(e, "admin-pricing"); }
}

// POST { pricing, note? }       saves new prices (all fields; checked again here).
// POST { restore: historyId }   puts back the prices as they were after that change.
// Each save is one transaction: the live document and a history entry change together. New bookings use the new prices;
// bookings already made keep the price they were charged.
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const b = await readJson(request);
    const by = staff.email || staff.uid;
    let next; let note = String(b.note || "").slice(0, 200); let restored = 0;
    if (b.restore) {
      const h = await HISTORY().doc(String(b.restore)).get();
      if (!h.exists || !h.data().after) throw new CheckoutError(404, "That change was not found.", "unknown");
      next = normalizePricing(h.data().after); restored = h.data().version || 0; note = note || `Restored the prices from version ${restored}`;
    } else {
      const v = validatePricing(b.pricing);
      if (!v.ok) throw new CheckoutError(400, v.error, "bad-pricing");
      next = v.pricing;
    }
    const out = await adminDb().runTransaction(async (tx) => {
      const snap = await tx.get(CONFIG());
      const before = snap.exists ? normalizePricing(snap.data()) : DEFAULT_PRICING;
      if (!restored && b.baseVersion !== undefined && Number(b.baseVersion) !== before.version) {
        throw new CheckoutError(409, "Someone else changed the prices while you were editing. Reload to see their changes.", "stale");
      }
      const changes = diffPricing(before, next);
      if (!changes.length) throw new CheckoutError(400, "Nothing has changed.", "no-change");
      const version = before.version + 1;
      const now = Date.now();
      tx.set(CONFIG(), { ...next, version, updatedAt: now, updatedBy: by, updatedAtServer: FieldValue.serverTimestamp() });
      tx.set(HISTORY().doc(), { at: now, by, note, version, restored, changes, before, after: { ...next, version } });
      return { version, changes: changes.length, updatedAt: now };
    });
    return json({ ok: true, ...out });
  } catch (e) { return errorResponse(e, "admin-pricing"); }
}
