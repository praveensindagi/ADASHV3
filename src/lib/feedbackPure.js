// Feedback rules shared by the rating page (preview) and both servers (what is actually stored and shown).
export const FEEDBACK_TAGS = ["Finish and longevity", "On time", "Products", "Listening", "Punctuality", "Booking"];
export const TOKEN_RE = /^[A-Za-z0-9_-]{20,64}$/;
export const NOTE_MAX = 500;

export const cleanRating = (v) => { const n = Math.round(Number(v)); return n >= 1 && n <= 5 ? n : 0; };
export const cleanTags = (v) => [...new Set((Array.isArray(v) ? v : []).map(String).filter((t) => FEEDBACK_TAGS.includes(t)))];
export const cleanNote = (v) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, NOTE_MAX);

/** Only 5-star feedback the client allowed, and that staff switched on, can ever appear on the website. */
export const isPublic = (f) => Boolean(f) && f.rating === 5 && f.clientAllowed === true && f.showOnWebsite === true && Boolean(f.note);

/** "Aarushi G." from a full name: never more than a first name and an initial. */
export function shortName(full) {
  const p = String(full || "").trim().split(/\s+/).filter(Boolean);
  if (!p.length) return "A client";
  return p.length === 1 ? p[0] : `${p[0]} ${p[p.length - 1][0].toUpperCase()}.`;
}

/** Numbers at the top of the dashboard page. `rows` = responses, `requested` = rating requests sent. */
export function summarize(rows, requested = 0) {
  const n = rows.length;
  const avg = n ? Math.round((rows.reduce((s, r) => s + r.rating, 0) / n) * 10) / 10 : 0;
  const recommend = n ? Math.round((rows.filter((r) => r.rating >= 4).length / n) * 100) : 0;
  const open = rows.filter((r) => !r.reply);
  const mentions = {};
  rows.forEach((r) => (r.tags || []).forEach((t) => { mentions[t] = (mentions[t] || 0) + 1; }));
  return {
    count: n, avg, recommendPct: recommend, needsReply: open.length,
    oldestOpenAt: open.length ? Math.min(...open.map((r) => r.at || 0)) : 0,
    responseRate: requested > 0 ? Math.min(100, Math.round((n / requested) * 100)) : 0,
    mentions: Object.entries(mentions).sort((a, b) => b[1] - a[1]).map(([tag, count]) => ({ tag, count })),
  };
}
