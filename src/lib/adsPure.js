import { ATTR_WINDOW_MS, isMetaTouch } from "./attributionPure.js";

// The numbers behind the Meta Ads page. Pure functions: Meta's figures come in, our own paid bookings are matched to them, and the
// result is what the page shows. Money here is in rupees (Meta reports spend in the account currency, INR).
const DAY = 86_400_000, IST = 5.5 * 3600e3;
export const istDay = (ms) => new Date(ms + IST).toISOString().slice(0, 10);
const round = (n, d = 0) => { const k = 10 ** d; return Math.round(n * k) / k; };

/** One action's count from Meta's "actions" list (several type names can mean the same thing). */
export const actionCount = (actions, ...types) => (actions || []).filter((a) => types.includes(a.action_type)).reduce((s, a) => s + (Number(a.value) || 0), 0);

/**
 * Which orders an ad gets credit for. An order counts when: the visit came from a Meta ad, the link was clicked up to 7 days before the
 * booking, the booking is paid online and verified, it was not cancelled, and no partner, referral or coupon code is on it (those go to the code first).
 * orders: [{ createdMs, attribution, status, paymentStatus, paidOnline, totalDue, partnerCode, referral, couponCode, events:[{look}] }]
 */
export function creditOrders(orders) {
  const credited = [];
  let tagged = 0, toCode = 0, unverified = 0;
  for (const o of orders) {
    const a = o.attribution;
    if (!isMetaTouch(a)) continue;
    tagged += 1;
    const gap = o.createdMs - (Number(a.at) || 0);
    if (gap < -60_000 || gap > ATTR_WINDOW_MS) continue;
    if (o.status === "cancelled") continue;
    if (!(o.paidOnline === true && (o.paymentStatus === "paid" || o.paymentStatus === "advance_paid"))) { unverified += 1; continue; }
    if (o.partnerCode || o.referral || o.couponCode) { toCode += 1; continue; }
    credited.push({ at: o.createdMs, campaign: String(a.campaign || ""), content: String(a.content || ""), value: Math.max(0, Number(o.totalDue) || 0), looks: (o.events || []).map((e) => e.look).filter(Boolean) });
  }
  return { credited, tagged, toCode, unverified };
}

const norm = (s) => String(s || "").trim().toLowerCase();
const campaignKey = (c, tag) => (tag && (tag === c.id || norm(tag) === norm(c.name)) ? true : false);

/** Join campaigns to the bookings credited to them. A tag matches a campaign by its Meta ID (best) or by its exact name. */
export function campaignRows(campaigns, credited) {
  return campaigns.map((c) => {
    const mine = credited.filter((b) => campaignKey(c, b.campaign));
    const revenue = mine.reduce((s, b) => s + b.value, 0);
    return {
      id: c.id, name: c.name, status: c.status, spend: round(c.spend), clicks: c.linkClicks || c.clicks || 0, impressions: c.impressions, reach: c.reach,
      bookings: mine.length, perBooking: mine.length ? round(c.spend / mine.length) : 0, revenue: round(revenue), ret: c.spend > 0 ? round(revenue / c.spend, 1) : 0,
      frequency: c.reach > 0 ? round(c.impressions / c.reach, 1) : 0,
    };
  });
}

/** Ads ranked by bookings (then by Meta's own results), with the cost of each booking. */
export function creativeRows(ads, credited, limit = 4) {
  return ads.map((a) => {
    const mine = credited.filter((b) => b.content && (b.content === a.id || norm(b.content) === norm(a.name)));
    return { id: a.id, name: a.name, bookings: mine.length, perBooking: mine.length ? round(a.spend / mine.length) : 0, spend: round(a.spend) };
  }).filter((a) => a.spend > 0).sort((x, y) => y.bookings - x.bookings || x.perBooking - y.perBooking || y.spend - x.spend).slice(0, limit);
}

export function lookRows(credited, limit = 4) {
  const n = {};
  credited.forEach((b) => b.looks.forEach((l) => { n[l] = (n[l] || 0) + 1; }));
  const all = Object.entries(n).sort((a, b) => b[1] - a[1]);
  const top = all.slice(0, limit).map(([name, count]) => ({ name, count }));
  const rest = all.slice(limit).reduce((s, [, c]) => s + c, 0);
  return rest ? [...top, { name: "Others", count: rest }] : top;
}

/** Shares of a list of {name, value}, largest first, as whole percents. */
export function shares(list, limit = 4) {
  const total = list.reduce((s, x) => s + x.value, 0);
  if (!total) return [];
  const sorted = [...list].sort((a, b) => b.value - a.value);
  const top = sorted.slice(0, limit).map((x) => ({ name: x.name, pct: Math.round((x.value / total) * 100) }));
  const rest = sorted.slice(limit).reduce((s, x) => s + x.value, 0);
  return rest ? [...top, { name: "Other", pct: Math.round((rest / total) * 100) }] : top;
}

/** Daily spend and credited revenue for the chart, one point per day, oldest first. */
export function dailySeries(spendByDay, credited, days, nowMs) {
  const rev = {};
  credited.forEach((b) => { const k = istDay(b.at); rev[k] = (rev[k] || 0) + b.value; });
  const out = [];
  for (let i = days - 1; i >= 0; i--) { const k = istDay(nowMs - i * DAY); out.push({ day: k, spend: round(spendByDay[k] || 0), revenue: round(rev[k] || 0) }); }
  return out;
}

/** Plain suggestions from the numbers above. Always for the owner to decide; never an instruction. */
export function insights({ campaigns, taggedOrders, totalOrders }) {
  const out = [];
  const live = campaigns.filter((c) => c.status === "live");
  const money = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  const hot = [...campaigns].filter((c) => c.frequency >= 3.5 && c.spend > 0).sort((a, b) => b.frequency - a.frequency)[0];
  if (hot) out.push({ title: `${hot.name} has been seen ${hot.frequency} times per person.`, detail: "Frequency is high. Add a fresh creative." });
  const dry = [...campaigns].filter((c) => c.spend >= 3000 && c.bookings === 0).sort((a, b) => b.spend - a.spend)[0];
  if (dry) out.push({ title: `${dry.name} spent ${money(dry.spend)} with no booking credited to it.`, detail: "Check that its ad links carry ad tags, or review the ad." });
  const withBookings = live.filter((c) => c.bookings >= 2);
  if (withBookings.length >= 2) {
    const best = [...withBookings].sort((a, b) => a.perBooking - b.perBooking)[0], worst = [...withBookings].sort((a, b) => b.perBooking - a.perBooking)[0];
    if (worst.perBooking >= best.perBooking * 1.3) out.push({ title: `${best.name} costs ${Math.round((1 - best.perBooking / worst.perBooking) * 100)}% less per booking than ${worst.name}.`, detail: `${money(best.perBooking)} against ${money(worst.perBooking)}. You could move some budget across.` });
  }
  const scored = campaigns.filter((c) => c.spend >= 2000 && c.bookings > 0);
  if (scored.length >= 3) {
    const low = [...scored].sort((a, b) => a.ret - b.ret)[0];
    out.push({ title: `${low.name} ${low.status === "paused" ? "is paused and " : ""}returns ${low.ret}x.`, detail: `Lowest of the ${scored.length}.${low.status === "paused" ? " Leave it paused." : ""}` });
  }
  if (totalOrders >= 10 && taggedOrders / totalOrders < 0.5) out.push({ title: `Only ${Math.round((taggedOrders / totalOrders) * 100)}% of bookings carry an ad tag.`, detail: "Add utm_source=meta&utm_campaign={{campaign.id}}&utm_content={{ad.id}} to every ad link so bookings can be matched." });
  return out.slice(0, 4);
}

/** 3,400,000 -> 34L ; 9,800 stays 9,800. Reach and impressions read better as lakh. */
export function compact(n) {
  n = Number(n) || 0;
  if (n >= 1e7) return `${round(n / 1e7, 1)}Cr`;
  if (n >= 1e5) return `${round(n / 1e5, 1)}L`;
  return Math.round(n).toLocaleString("en-IN");
}
