// Which ad a booking came from. The booking page remembers the ad tags from the link a visitor arrived by (only after they accept
// analytics cookies) and sends them with the booking; the server cleans them here and keeps them on the order.
export const ATTR_WINDOW_MS = 7 * 86_400_000;   // an ad gets credit for bookings made up to 7 days after the click
const KEYS = { utm_source: "source", utm_medium: "medium", utm_campaign: "campaign", utm_content: "content", utm_term: "term", fbclid: "fbclid" };
const clean = (v, max) => String(v ?? "").replace(/[^\w.\-+:|~ /]/g, "").trim().slice(0, max);

/** Whitelist and shorten what the browser sent. Returns null when there is nothing to keep. `at` (when the link was opened) must be recent. */
export function cleanAttribution(raw, nowMs = Date.now()) {
  if (!raw || typeof raw !== "object") return null;
  const out = {};
  for (const [from, to] of Object.entries(KEYS)) { const v = clean(raw[from] ?? raw[to], to === "fbclid" ? 200 : 100); if (v) out[to] = v; }
  if (!out.source && !out.fbclid && !out.campaign) return null;
  const at = Number(raw.at);
  out.at = Number.isFinite(at) && at > nowMs - 30 * 86_400_000 && at <= nowMs + 60_000 ? Math.round(at) : nowMs;
  return out;
}

const META = new Set(["meta", "facebook", "fb", "instagram", "ig", "an", "meta_ads"]);
/** True when the tags say the visit came from a Meta (Facebook or Instagram) ad. */
export const isMetaTouch = (a) => Boolean(a) && (Boolean(a.fbclid) || META.has(String(a.source || "").toLowerCase()));
