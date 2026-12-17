import { adminDb, Timestamp } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { actionCount, campaignRows, creativeRows, creditOrders, dailySeries, insights, istDay, lookRows, shares } from "@/lib/adsPure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const API = "https://graph.facebook.com/v21.0", DAY = 86_400_000;
const num = (v) => Number(v) || 0;
const CACHE_MS = 30 * 60_000, REFRESH_GAP_MS = 60_000;
const cache = new Map();                                  // per server instance: results are reused for 30 minutes

function config() {
  const token = process.env.META_ADS_TOKEN, acct = String(process.env.META_AD_ACCOUNT_ID || "").replace(/^act_/, "");
  if (!token || !/^\d+$/.test(acct)) throw new CheckoutError(503, "Meta Ads is not connected. Add META_ADS_TOKEN and META_AD_ACCOUNT_ID on the server.", "not-configured");
  return { token, acct };
}
// The key goes in a header, never in the URL, so it cannot end up in a log. This dashboard only ever reads (ads_read).
async function graph(token, path, params = {}) {
  const url = `${API}/${path}?${new URLSearchParams(params)}`;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 25_000);
  try {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: ctl.signal });
    if (!r.ok) throw new Error(`graph ${r.status} ${(await r.text()).slice(0, 200)}`);
    return await r.json();
  } finally { clearTimeout(t); }
}
const statusOf = (s) => (s === "ACTIVE" ? "live" : /PAUSED/.test(s) ? "paused" : /ARCHIVED|DELETED/.test(s) ? "gone" : /DISAPPROVED|WITH_ISSUES/.test(s) ? "issue" : "other");
const metrics = (r) => ({
  spend: num(r.spend), impressions: num(r.impressions), reach: num(r.reach), clicks: num(r.clicks),
  linkClicks: actionCount(r.actions, "link_click"), landingViews: actionCount(r.actions, "landing_page_view"),
  checkouts: actionCount(r.actions, "initiate_checkout", "offsite_conversion.fb_pixel_initiate_checkout"),
});

async function loadOrders(sinceMs) {
  const snap = await adminDb().collection("orders").where("createdAt", ">=", Timestamp.fromMillis(sinceMs)).limit(3000).get();
  return snap.docs.map((d) => {
    const x = d.data();
    return { createdMs: x.createdAt?.toMillis ? x.createdAt.toMillis() : 0, attribution: x.attribution || null, status: x.status, paymentStatus: x.paymentStatus, paidOnline: x.paidOnline === true,
      totalDue: Number(x.totalDue) || 0, partnerCode: x.partnerCode || null, referral: x.referral || null, couponCode: x.couponCode || null, events: (x.events || []).map((e) => ({ look: e.look || "" })) };
  });
}

async function build(days) {
  const { token, acct } = config();
  const now = Date.now(), curStart = now - (days - 1) * DAY, prevStart = now - (2 * days - 1) * DAY;
  const cur = { since: istDay(curStart), until: istDay(now) }, prev = { since: istDay(prevStart), until: istDay(curStart - DAY) };
  const ins = (extra, range = cur) => graph(token, `act_${acct}/insights`, { time_range: JSON.stringify(range), limit: "100", ...extra });
  const parts = await Promise.allSettled([
    ins({ level: "account", fields: "spend,impressions,reach,clicks,actions" }),                                   // 0 totals now
    ins({ level: "account", fields: "spend" }, prev),                                                                // 1 totals before
    ins({ level: "campaign", fields: "campaign_id,campaign_name,spend,impressions,reach,clicks,actions" }),        // 2
    graph(token, `act_${acct}/campaigns`, { fields: "id,name,effective_status", limit: "100" }),                    // 3
    ins({ level: "ad", fields: "ad_id,ad_name,campaign_id,spend" }),                                                 // 4
    ins({ level: "account", time_increment: "1", fields: "spend" }),                                                 // 5 daily
    ins({ level: "account", breakdowns: "age", fields: "clicks" }),                                                  // 6
    ins({ level: "account", breakdowns: "publisher_platform,platform_position", fields: "clicks" }),                // 7
    loadOrders(Date.parse(`${prev.since}T00:00:00+05:30`)),                                                                                           // 8 our own bookings
  ]);
  if (parts[0].status === "rejected" || parts[2].status === "rejected" || parts[8].status === "rejected") {
    for (const p of parts) if (p.status === "rejected") console.error("[meta]", p.reason?.message || p.reason);
    throw new CheckoutError(502, "Meta did not accept the request. Check that the token is valid and can read this ad account.", "meta-failed");
  }
  const partial = parts.map((p, i) => (p.status === "rejected" ? i : -1)).filter((i) => i >= 0 && i !== 1);
  const ok = (i) => (parts[i].status === "fulfilled" ? parts[i].value : { data: [] });
  const tot = metrics(ok(0).data?.[0] || {}), spendBefore = num(ok(1).data?.[0]?.spend);

  const orders = parts[8].value, curStartMs = Date.parse(`${cur.since}T00:00:00+05:30`);
  const curOrders = orders.filter((o) => o.createdMs >= curStartMs), prevOrders = orders.filter((o) => o.createdMs < curStartMs);
  const now30 = creditOrders(curOrders), before = creditOrders(prevOrders);

  const status = Object.fromEntries((ok(3).data || []).map((c) => [c.id, statusOf(c.effective_status)]));
  const campaigns = (ok(2).data || []).map((r) => ({ id: r.campaign_id, name: r.campaign_name, status: status[r.campaign_id] || "other", ...metrics(r) })).filter((c) => c.status !== "gone");
  const rows = campaignRows(campaigns, now30.credited).sort((a, b) => b.spend - a.spend);
  const ads = (ok(4).data || []).map((r) => ({ id: r.ad_id, name: r.ad_name, spend: num(r.spend) }));
  const spendByDay = Object.fromEntries((ok(5).data || []).map((r) => [r.date_start, num(r.spend)]));

  const revenue = now30.credited.reduce((s, b) => s + b.value, 0), bookings = now30.credited.length;
  const perBooking = bookings ? Math.round(tot.spend / bookings) : 0, perBookingBefore = before.credited.length && spendBefore ? Math.round(spendBefore / before.credited.length) : 0;
  const clicked = tot.linkClicks || tot.clicks;
  return {
    connected: true, days, fetchedAt: now, partial,
    stats: { spend: Math.round(tot.spend), spendBefore: Math.round(spendBefore), bookings, bookingsBefore: before.credited.length, shareOfBookings: curOrders.length ? Math.round((bookings / curOrders.length) * 100) : 0,
      perBooking, perBookingBefore, revenue: Math.round(revenue), ret: tot.spend > 0 ? Math.round((revenue / tot.spend) * 10) / 10 : 0, reach: tot.reach, impressions: tot.impressions },
    series: dailySeries(spendByDay, now30.credited, days, now),
    funnel: { seen: tot.impressions, clicked, opened: tot.landingViews, checkout: tot.checkouts, paid: bookings },
    campaigns: rows, creatives: creativeRows(ads, now30.credited), looks: lookRows(now30.credited),
    ages: shares((ok(6).data || []).map((r) => ({ name: r.age, value: num(r.clicks) }))),
    placements: shares((ok(7).data || []).map((r) => ({ name: placementName(r.publisher_platform, r.platform_position), value: num(r.clicks) }))),
    tracking: { adBookingsTagged: now30.tagged, orders: curOrders.length, creditedToCode: now30.toCode, unverified: now30.unverified, pixelSeen: tot.landingViews > 0 || tot.checkouts > 0, healthy: partial.length === 0 && (tot.spend === 0 || tot.landingViews > 0) },
    insights: insights({ campaigns: rows, taggedOrders: now30.tagged, totalOrders: curOrders.length }),
  };
}
const PLATFORM = { instagram: "Instagram", facebook: "Facebook", audience_network: "Audience Network", messenger: "Messenger" };
/** Meta's (platform, position) pair as a short label: Instagram Reels, Instagram Stories, Facebook feed. */
function placementName(platform, position) {
  const p = PLATFORM[platform] || "Other";
  const pos = String(position || "").replace(/^(instagram|facebook)_/, "");
  const slot = /reels/.test(pos) ? "Reels" : /stor/.test(pos) ? "Stories" : /^(feed|stream)$/.test(pos) ? "feed" : /explore/.test(pos) ? "Explore" : pos.replace(/_/g, " ");
  return slot ? `${p} ${slot}` : p;
}

// GET ?days=7|30|90            the page's numbers (read-only; refreshed from Meta at most every 30 minutes)
// GET ?days=30&refresh=1       ask for fresh numbers (no more than once a minute)
// GET ?status=1                connection details for the Connect screen
export async function GET(request) {
  try {
    await requireStaff(request);
    const u = new URL(request.url);
    if (u.searchParams.get("status") === "1") return json(await connectionStatus());
    const days = ({ "7": 7, "30": 30, "90": 90 })[u.searchParams.get("days") || "30"] || 30;
    const hit = cache.get(days), now = Date.now();
    if (hit && now - hit.at < CACHE_MS && !(u.searchParams.get("refresh") === "1" && now - hit.at > REFRESH_GAP_MS)) return json(hit.data);
    const data = await build(days);
    cache.set(days, { at: now, data });
    return json(data);
  } catch (e) { return errorResponse(e, "admin-meta"); }
}

async function connectionStatus() {
  const token = process.env.META_ADS_TOKEN, acct = String(process.env.META_AD_ACCOUNT_ID || "").replace(/^act_/, "");
  const out = { tokenSet: Boolean(token), accountIdSet: /^\d+$/.test(acct), account: null, error: "", tagged30: 0, orders30: 0, pixelSeen: null };
  if (out.tokenSet && out.accountIdSet) {
    try {
      const a = await graph(token, `act_${acct}`, { fields: "name,currency,account_status,business_country_code" });
      out.account = { name: a.name || "", currency: a.currency || "", active: a.account_status === 1, country: a.business_country_code || "" };
    } catch (e) { console.error("[meta]", e?.message || e); out.error = "Meta did not accept the key. Check that it is valid and can read this ad account."; }
  }
  try {
    const o = await loadOrders(Date.now() - 29 * DAY);
    out.orders30 = o.length; out.tagged30 = creditOrders(o).tagged;
  } catch { /* the Connect screen still works without it */ }
  return out;
}
