// Website media: every picture and film the dashboard can change, by link.
// Pure (no server code) and copied unchanged into the dashboard project, so both sides agree.
import { safeUrl } from './campaignPure';

const CLOUD = 'https://res.cloudinary.com/wa2qbd8n/video/upload';
export const BUILT_IN = {
  hero: {
    desktop: `${CLOUD}/f_auto,q_auto,w_1920/v1789943312/Ellen.mp4`,
    mobile: `${CLOUD}/f_auto,q_auto,w_780/v1789943312/Ellen.mp4`,
    poster: `${CLOUD}/f_auto,q_auto,w_1920/v1789943312/Ellen.jpg`,
  },
  bride: {
    desktop: `${CLOUD}/f_auto,q_auto,w_1920/v1792486275/SoftGlam_Desktop_16x9.mp4`,
    mobile: `${CLOUD}/f_auto,q_auto,w_780/v1792359595/SoftGlam_Reel_v3.mp4`,
    poster: `${CLOUD}/f_auto,q_auto,w_1920/v1792486275/SoftGlam_Desktop_16x9.jpg`,
  },
};

const E1 = '/media/ellen-1.webp';
const E2 = '/media/ellen-2.webp';
const pic = (key, group, label, where, builtIn, shape) => ({ key, group, label, where, kind: 'picture', shape, builtIn });

export const GROUPS = ['Home page films', 'Banners and sidebars', 'Page pictures', 'Journal covers'];
export const MEDIA_SLOTS = [
  { key: 'hero', group: GROUPS[0], label: 'Hero film', where: 'Top of the home page', kind: 'film', builtIn: BUILT_IN.hero },
  { key: 'bride', group: GROUPS[0], label: 'Soft Glam film', where: 'Home page, wedding season section', kind: 'film', builtIn: BUILT_IN.bride },
  pic('booking-side', GROUPS[1], 'Booking page sidebar picture', 'Beside the booking form, on desktop', '', 'Tall, fills the black side panel'),
  pic('booking-banner', GROUPS[1], 'Booking page banner', 'Top of the first booking step', '', 'Wide, 21:9'),
  pic('looks-banner', GROUPS[1], 'Looks page banner', 'Top of the Looks page', '', 'Wide, 21:9'),
  pic('gift-banner', GROUPS[1], 'Gift cards banner', 'Top of the gift card page', '', 'Wide, 21:9'),
  pic('prive-banner', GROUPS[1], 'Privé page banner', 'Top of the Privé page', '', 'Wide, 21:9'),
  pic('press-portrait', GROUPS[2], 'Portrait, Press page', 'Press page', E2, 'Portrait'),
  pic('careers-portrait', GROUPS[2], 'Portrait, Careers page', 'Careers page', E1, 'Portrait'),
  pic('about-1', GROUPS[2], 'Portrait, About page (top)', 'About page, top section', E1, 'Portrait'),
  pic('about-2', GROUPS[2], 'Portrait, About page (lower)', 'About page, lower section', E2, 'Portrait'),
  pic('experience-hero', GROUPS[2], 'Experience page hero', 'Experience page, top', E1, 'Portrait'),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => pic(`journal-${n}`, GROUPS[3], `Journal issue ${n} cover`, `The Journal, issue ${n}`, n % 2 ? E1 : E2, 'Portrait')),
];
export const SLOT_BY_KEY = Object.fromEntries(MEDIA_SLOTS.map((s) => [s.key, s]));

export const FOCUS = ['top', 'center', 'bottom'];
export const SHOW = ['all', 'desktop', 'phone'];
const str = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const ms = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Math.floor(Number(v)) : 0);

/** One saved override, cleaned. Links must be https or start with "/"; anything else becomes empty. */
export function normalizeMedia(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    desktop: safeUrl(r.desktop), mobile: safeUrl(r.mobile), poster: safeUrl(r.poster), image: safeUrl(r.image),
    alt: str(r.alt, 140),
    focus: FOCUS.includes(r.focus) ? r.focus : 'center',
    show: SHOW.includes(r.show) ? r.show : 'all',
    startsAt: ms(r.startsAt), endsAt: ms(r.endsAt),
  };
}

export function validateMedia(slotKey, raw) {
  const slot = SLOT_BY_KEY[slotKey];
  if (!slot) return { ok: false, error: 'That place does not exist.' };
  const m = normalizeMedia(raw);
  const bad = (k) => raw && raw[k] && !m[k];
  if (slot.kind === 'film') {
    for (const k of ['desktop', 'mobile', 'poster']) if (bad(k)) return { ok: false, error: 'Links must start with https://.' };
    if (!m.desktop) return { ok: false, error: 'Add the wide film link.' };
  } else {
    if (bad('image')) return { ok: false, error: 'The picture link must start with https://.' };
    if (!m.image) return { ok: false, error: 'Add the picture link.' };
  }
  if (m.startsAt && m.endsAt && m.endsAt <= m.startsAt) return { ok: false, error: 'The end must be after the start.' };
  return { ok: true, value: m };
}

/** Is this override showing at this moment? */
export function mediaActive(m, now) {
  if (!m) return false;
  if (m.startsAt && now < m.startsAt) return false;
  if (m.endsAt && now >= m.endsAt) return false;
  return true;
}

/** What the website needs: only the places that have an active override. Everything else keeps its built-in file. */
export function publicMedia(slots, now) {
  const out = {};
  for (const slot of MEDIA_SLOTS) {
    const raw = slots && slots[slot.key];
    if (!raw) continue;
    const m = normalizeMedia(raw);
    if (!mediaActive(m, now)) continue;
    if (slot.kind === 'film' ? !m.desktop : !m.image) continue;
    out[slot.key] = slot.kind === 'film'
      ? { desktop: m.desktop, mobile: m.mobile || '', poster: m.poster || '' }
      : { image: m.image, alt: m.alt, focus: m.focus, show: m.show };
  }
  return out;
}

/** The link or links in use now for a place, for the dashboard list. */
export function currentLinks(slot, raw, now) {
  const m = raw ? normalizeMedia(raw) : null;
  if (m && mediaActive(m, now) && (slot.kind === 'film' ? m.desktop : m.image)) {
    return { source: 'link', links: slot.kind === 'film' ? [['Wide film', m.desktop], ['Tall film, phones', m.mobile], ['Still picture', m.poster]].filter((x) => x[1]) : [['Picture', m.image]] };
  }
  const b = slot.builtIn;
  if (!b) return { source: raw ? 'scheduled' : 'empty', links: [] };
  return { source: 'builtin', links: slot.kind === 'film' ? [['Wide film', b.desktop], ['Tall film, phones', b.mobile], ['Still picture', b.poster]].filter((x) => x[1]) : [['Picture', b]] };
}
