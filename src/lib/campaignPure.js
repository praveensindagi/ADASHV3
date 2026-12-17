/**
 * campaignPure.js
 * A campaign is a sale or an exclusive offer set up in the dashboard (Firestore: campaigns/{id}).
 * One campaign carries the offer, the home page hero, the top bar, the booking page card and the colours.
 * No imports from the app, so the website, the payment routes and the dashboard share this one file
 * (a copy lives in the dashboard).
 */
import { SERVICE_NAMES } from './pricingPure';

const DAY = 86400000;

// ── Brand themes. Black, white and grey only. The accent is optional and never used on a button. ──
export const THEMES = {
  white: { label: 'White', dark: false, bg: '#FFFFFF', fg: '#000000', muted: '#6E6E73', btnBg: '#000000', btnFg: '#FFFFFF', line: '#E3E3E3' },
  black: { label: 'Black', dark: true, bg: '#000000', fg: '#FFFFFF', muted: '#A1A1A6', btnBg: '#FFFFFF', btnFg: '#000000', line: '#2C2C2E' },
  grey: { label: 'Soft grey', dark: false, bg: '#F5F5F7', fg: '#000000', muted: '#6E6E73', btnBg: '#000000', btnFg: '#FFFFFF', line: '#E3E3E3' },
  near: { label: 'Near black', dark: true, bg: '#0A0A0A', fg: '#F5F5F7', muted: '#A1A1A6', btnBg: '#F5F5F7', btnFg: '#0A0A0A', line: '#2C2C2E' },
};
export const ACCENTS = {
  none: { label: 'None, pure brand' },
  rose: { label: 'Rosé', onDark: '#E3B5B8', onLight: '#8E4A4F' },
  champagne: { label: 'Champagne', onDark: '#D9BF8C', onLight: '#7A6130' },
};
export const TITLE_FONTS = { bodoni: 'Bodoni Moda', inter: 'Inter' };
export const TITLE_SIZES = { s: 'clamp(34px,6vw,64px)', m: 'clamp(40px,8vw,88px)', l: 'clamp(46px,10vw,120px)', xl: 'clamp(54px,12vw,160px)' };
export const SPACING = { tight: '-0.04em', normal: '-0.01em', wide: '0.06em' };
export const SHAPES = { square: '0px', soft: '8px', pill: '999px' };

// ── Contrast ─────────────────────────────────────────────────────────────
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/** The colours a campaign resolves to, for the website and the dashboard preview. */
export function campaignColours(style) {
  const t = THEMES[style.theme] || THEMES.black;
  const a = ACCENTS[style.accent];
  const accent = a && a.onDark ? (t.dark ? a.onDark : a.onLight) : t.fg;
  return { ...t, accent };
}

// ── Defaults and cleaning ────────────────────────────────────────────────
export const DEFAULT_CAMPAIGN = {
  name: '', note: '', status: 'draft', startsAt: 0, endsAt: 0,
  offer: { kind: 'percent', value: 15, cap: 0, minSubtotal: 0, services: [], audience: 'all' },
  hero: {
    on: true, eyebrow: '', title: '', subtitle: '', button: 'Book now', layout: 'split',
    mediaType: 'image', imageUrl: '', videoUrl: '', posterUrl: '', focus: 'center', darken: 35, phoneStill: true, countdown: true,
  },
  bar: { on: true, text: '' },
  bookingCard: { on: true, title: '', badge: '', text: '', showSaving: true },
  style: { theme: 'black', accent: 'none', titleFont: 'bodoni', titleSize: 'l', weight: 'regular', spacing: 'normal', caps: false, align: 'left', shape: 'square' },
};

const str = (v, max, fb = '') => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max) : fb);
const int = (v, lo, hi, fb) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= lo && n <= hi ? n : fb; };
const pick = (v, allowed, fb) => (allowed.includes(v) ? v : fb);
/** Only https links or files on our own site. Anything else (javascript:, data:, http:) becomes empty. */
export const safeUrl = (v) => { const s = str(v, 600); return /^https:\/\/[^\s"'<>]+$/i.test(s) || /^\/(?!\/)[^\s"'<>]*$/.test(s) ? s : ''; };

export function normalizeCampaign(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const d = DEFAULT_CAMPAIGN;
  const o = r.offer || {}; const h = r.hero || {}; const b = r.bar || {}; const c = r.bookingCard || {}; const s = r.style || {};
  const kind = pick(o.kind, ['percent', 'flat', 'none'], 'percent');   // 'none' = an announcement with no discount
  return {
    id: str(r.id, 40),
    name: str(r.name, 60), note: str(r.note, 200),
    status: pick(r.status, ['draft', 'scheduled'], 'draft'),
    startsAt: int(r.startsAt, 0, 4e12, 0), endsAt: int(r.endsAt, 0, 4e12, 0),
    offer: {
      kind,
      value: kind === 'none' ? 0 : kind === 'percent' ? int(o.value, 1, 90, d.offer.value) : int(o.value, 1, 100000, 1000),
      cap: int(o.cap, 0, 100000, 0), minSubtotal: int(o.minSubtotal, 0, 500000, 0),
      services: Array.isArray(o.services) ? [...new Set(o.services.filter((x) => SERVICE_NAMES.includes(x)))] : [],
      audience: pick(o.audience, ['all', 'prive'], 'all'),
    },
    hero: {
      on: h.on !== false, eyebrow: str(h.eyebrow, 60), title: str(h.title, 80), subtitle: str(h.subtitle, 220), button: str(h.button, 30, 'Book now') || 'Book now',
      layout: pick(h.layout, ['split', 'full'], 'split'), mediaType: pick(h.mediaType, ['image', 'video'], 'image'),
      imageUrl: safeUrl(h.imageUrl), videoUrl: safeUrl(h.videoUrl), posterUrl: safeUrl(h.posterUrl),
      focus: pick(h.focus, ['top', 'center', 'bottom'], 'center'), darken: int(h.darken, 0, 70, 35), phoneStill: h.phoneStill !== false, countdown: h.countdown !== false,
    },
    bar: { on: b.on !== false, text: str(b.text, 120) },
    bookingCard: { on: c.on !== false, title: str(c.title, 50), badge: str(c.badge, 20), text: str(c.text, 120), showSaving: c.showSaving !== false },
    style: {
      theme: pick(s.theme, Object.keys(THEMES), 'black'), accent: pick(s.accent, Object.keys(ACCENTS), 'none'),
      titleFont: pick(s.titleFont, Object.keys(TITLE_FONTS), 'bodoni'), titleSize: pick(s.titleSize, Object.keys(TITLE_SIZES), 'l'),
      weight: pick(s.weight, ['regular', 'medium'], 'regular'), spacing: pick(s.spacing, Object.keys(SPACING), 'normal'),
      caps: s.caps === true, align: pick(s.align, ['left', 'center'], 'left'), shape: pick(s.shape, Object.keys(SHAPES), 'square'),
    },
  };
}

/** Strict check of what the admin submits. { ok, campaign } or { ok:false, error }. */
export function validateCampaign(input) {
  if (!input || typeof input !== 'object') return { ok: false, error: 'Nothing to save.' };
  const c = normalizeCampaign(input);
  if (!c.name) return { ok: false, error: 'Give the campaign a name.' };
  if (!c.startsAt || !c.endsAt) return { ok: false, error: 'Set when the campaign starts and ends.' };
  if (c.endsAt <= c.startsAt) return { ok: false, error: 'The end time must be after the start time.' };
  if (c.endsAt - c.startsAt > 90 * DAY) return { ok: false, error: 'A campaign can run for 90 days at most.' };
  if (c.offer.kind !== 'none' && input.offer && Number(input.offer.value) !== c.offer.value) {
    return { ok: false, error: c.offer.kind === 'percent' ? 'Percent off must be a whole number from 1 to 90.' : 'Amount off must be a whole number from 1 to 1,00,000.' };
  }
  if (c.hero.on && !c.hero.title) return { ok: false, error: 'The hero needs a title, or switch the hero off.' };
  if (c.hero.on && c.hero.mediaType === 'video' && !c.hero.videoUrl) return { ok: false, error: 'Add a link to the video, or choose a picture.' };
  for (const k of ['imageUrl', 'videoUrl', 'posterUrl']) {
    if (input.hero && input.hero[k] && !c.hero[k]) return { ok: false, error: 'Media links must start with https://.' };
  }
  if (c.bar.on && !c.bar.text) return { ok: false, error: 'Write the top bar text, or switch it off.' };
  if (c.bookingCard.on && !c.bookingCard.title) return { ok: false, error: 'The booking page card needs a title, or switch it off.' };
  const t = campaignColours(c.style);
  if (contrast(t.bg, t.fg) < 4.5 || contrast(t.btnBg, t.btnFg) < 4.5 || (c.style.accent !== 'none' && contrast(t.bg, t.accent) < 4.5)) {
    return { ok: false, error: 'These colours are hard to read. Choose another theme or accent.' };
  }
  return { ok: true, campaign: c };
}

// ── Status, eligibility, price ───────────────────────────────────────────
export function campaignStatus(c, now = Date.now()) {
  if (c.status !== 'scheduled') return 'draft';
  if (now < c.startsAt) return 'scheduled';
  if (now > c.endsAt) return 'ended';
  return 'live';
}

/** What the offer takes off `base`. Pure; the server uses the same function the page does. */
export function campaignAmount(offer, base) {
  if (!offer || offer.kind === 'none' || !(base > 0) || base < (offer.minSubtotal || 0)) return 0;
  let off = offer.kind === 'flat' ? offer.value : Math.round((base * offer.value) / 100);
  if (offer.cap > 0) off = Math.min(off, offer.cap);
  return Math.max(0, Math.min(off, base));
}

/** Who gets it. With a service list, every makeup in the booking must be on it. */
export function campaignEligible(c, { services = [], isMember = false } = {}) {
  if (!c) return false;
  if (c.offer.audience === 'prive' && !isMember) return false;
  if (c.offer.services.length && (!services.length || services.some((s) => !c.offer.services.includes(s)))) return false;
  return true;
}

/** The same shape the old sale had, so the banner, hero and booking summary read it one way. */
export function saleFromCampaign(c, nowMs = Date.now()) {
  if (!c || campaignStatus(c, nowMs) !== 'live') return { phase: c && campaignStatus(c, nowMs) === 'scheduled' ? 'upcoming' : 'off', live: false, percent: 0, offer: null, campaign: null };
  const msLeft = c.endsAt - nowMs;
  return {
    phase: msLeft < DAY ? 'lastday' : 'live', live: true, id: c.id, name: c.name,
    percent: c.offer.kind === 'percent' ? c.offer.value : 0, offer: c.offer.kind === 'none' ? null : c.offer,
    msLeft, endsAt: c.endsAt, daysLeft: Math.floor(msLeft / DAY), lastDay: msLeft < DAY,
    bar: c.bar.on && Boolean(c.bar.text), heroOn: c.hero.on, campaign: c,
  };
}

/** Human words for an offer: "15% off" or "₹1,500 off". */
export const offerWords = (o) => (!o || o.kind === 'none' ? '' : o.kind === 'flat' ? `₹${o.value.toLocaleString('en-IN')} off` : `${o.value}% off`);

/** What the public website needs. No notes, no author. */
export function publicCampaign(c) {
  const { note, ...rest } = c; // eslint-disable-line no-unused-vars
  return rest;
}
