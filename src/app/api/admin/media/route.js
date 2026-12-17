import { adminDb } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { SLOT_BY_KEY, normalizeMedia, validateMedia } from "@/lib/mediaPure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Website media. config/media holds { slots: { <place>: { links, alt, focus, show, dates } } }; a place with no entry keeps its built-in file.
// Every change is kept in mediaHistory. The website reads the live links through /api/media (cached for about 30 seconds).
const CONFIG = () => adminDb().collection("config").doc("media");
const HISTORY = () => adminDb().collection("mediaHistory");

// GET: every override now, and the latest changes.
export async function GET(request) {
  try {
    await requireStaff(request);
    const [cfg, hist] = await Promise.all([CONFIG().get(), HISTORY().orderBy("at", "desc").limit(120).get()]);
    return json({
      now: Date.now(),
      slots: cfg.exists ? (cfg.data().slots || {}) : {},
      history: hist.docs.map((h) => { const x = h.data(); return { id: h.id, slot: x.slot, at: x.at || 0, by: x.by || "", after: x.after || null }; }),
    });
  } catch (e) { return errorResponse(e, "admin-media"); }
}

// POST { slot, value }            save a new link (or links) for one place
// POST { slot, action: "builtin" } go back to the built-in file
// POST { restore: historyId }      put back what a place had after that change
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const b = await readJson(request);
    const by = staff.email || staff.uid;
    let slot = String(b.slot || "");
    let next; // an entry, or null for "built-in"
    if (b.restore) {
      const h = await HISTORY().doc(String(b.restore)).get();
      if (!h.exists) throw new CheckoutError(404, "That change was not found.", "unknown");
      slot = h.data().slot;
      next = h.data().after || null;
      if (next) { const v = validateMedia(slot, next); if (!v.ok) throw new CheckoutError(400, v.error, "bad-media"); next = v.value; }
    } else if (b.action === "builtin") {
      if (!SLOT_BY_KEY[slot]) throw new CheckoutError(400, "That place does not exist.", "bad-slot");
      next = null;
    } else {
      const v = validateMedia(slot, b.value);
      if (!v.ok) throw new CheckoutError(400, v.error, "bad-media");
      next = v.value;
    }
    const now = Date.now();
    const out = await adminDb().runTransaction(async (tx) => {
      const snap = await tx.get(CONFIG());
      const slots = { ...(snap.exists ? (snap.data().slots || {}) : {}) };
      const before = slots[slot] || null;
      if (JSON.stringify(before ? normalizeMedia(before) : null) === JSON.stringify(next)) throw new CheckoutError(400, "Nothing has changed.", "no-change");
      if (next) slots[slot] = { ...next, updatedAt: now, updatedBy: by }; else delete slots[slot];
      tx.set(CONFIG(), { slots, updatedAt: now, updatedBy: by });
      tx.set(HISTORY().doc(), { slot, at: now, by, before, after: next });
      return { slot, at: now };
    });
    return json({ ok: true, ...out });
  } catch (e) { return errorResponse(e, "admin-media"); }
}
