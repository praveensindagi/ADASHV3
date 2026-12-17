import { adminDb } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { normalizeCampaign, validateCampaign, campaignStatus } from "@/lib/campaignPure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The stored document never holds its own id.
const doc = (c) => { const { id, ...rest } = c; return rest; }; // eslint-disable-line no-unused-vars
const COL = () => adminDb().collection("campaigns");

async function overlapping(c, selfId) {
  const snap = await COL().where("status", "==", "scheduled").get();
  return snap.docs.map((d) => ({ ...normalizeCampaign(d.data()), id: d.id }))
    .find((o) => o.id !== selfId && o.startsAt < c.endsAt && c.startsAt < o.endsAt) || null;
}

// What each campaign has brought in so far: bookings and discount given.
async function results(id) {
  const snap = await adminDb().collection("orders").where("saleId", "==", id).limit(1000).get();
  let discount = 0;
  snap.docs.forEach((d) => { discount += Number(d.data().saleDiscount) || 0; });
  return { bookings: snap.size, discount };
}

// GET: every campaign, with its status now and its results.
export async function GET(request) {
  try {
    await requireStaff(request);
    const now = Date.now();
    const snap = await COL().get();
    const rows = await Promise.all(snap.docs.map(async (d) => {
      const c = { ...normalizeCampaign(d.data()), id: d.id };
      return { ...c, state: campaignStatus(c, now), updatedAt: d.data().updatedAt || 0, updatedBy: d.data().updatedBy || "", results: await results(d.id) };
    }));
    rows.sort((a, b) => b.startsAt - a.startsAt);
    return json({ campaigns: rows, now });
  } catch (e) { return errorResponse(e, "admin-campaigns"); }
}

// POST { campaign, id? }        save a draft or an update (checked again here).
// POST { action, id }           schedule | unschedule | end | duplicate | delete
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const by = staff.email || staff.uid;
    const b = await readJson(request);
    const now = Date.now();

    if (b.action) {
      const ref = COL().doc(String(b.id || ""));
      const snap = await ref.get();
      if (!snap.exists) throw new CheckoutError(404, "That campaign was not found.", "unknown");
      const c = { ...normalizeCampaign(snap.data()), id: ref.id };
      if (b.action === "schedule") {
        const v = validateCampaign(c);
        if (!v.ok) throw new CheckoutError(400, v.error, "invalid");
        if (v.campaign.endsAt <= now) throw new CheckoutError(400, "The end time has already passed. Change the dates first.", "past");
        const clash = await overlapping(v.campaign, ref.id);
        if (clash) throw new CheckoutError(409, `“${clash.name}” already runs on those dates. Only one campaign can run at a time.`, "overlap");
        await ref.set({ ...doc(v.campaign), status: "scheduled", updatedAt: now, updatedBy: by }, { merge: false });
      } else if (b.action === "unschedule") {
        await ref.set({ ...doc(c), status: "draft", updatedAt: now, updatedBy: by });
      } else if (b.action === "end") {
        if (campaignStatus(c, now) !== "live") throw new CheckoutError(400, "Only a live campaign can be ended.", "not-live");
        await ref.set({ ...doc(c), endsAt: now, updatedAt: now, updatedBy: by });
      } else if (b.action === "duplicate") {
        const copy = COL().doc();
        await copy.set({ ...doc(c), name: `${c.name} copy`.slice(0, 60), status: "draft", startsAt: 0, endsAt: 0, createdAt: now, updatedAt: now, updatedBy: by });
        return json({ ok: true, id: copy.id });
      } else if (b.action === "delete") {
        if (campaignStatus(c, now) === "live") throw new CheckoutError(400, "End a live campaign before deleting it.", "live");
        await ref.delete();
      } else throw new CheckoutError(400, "Unknown action.", "bad-action");
      return json({ ok: true, id: ref.id });
    }

    const v = validateCampaign(b.campaign);
    if (!v.ok) throw new CheckoutError(400, v.error, "invalid");
    const ref = b.id ? COL().doc(String(b.id)) : COL().doc();
    const snap = b.id ? await ref.get() : null;
    if (b.id && !snap.exists) throw new CheckoutError(404, "That campaign was not found.", "unknown");
    const was = snap ? normalizeCampaign(snap.data()) : null;
    // A scheduled campaign stays scheduled when edited, so it is checked for clashes again. A live one cannot change its start.
    let status = was ? was.status : "draft";
    if (status === "scheduled") {
      if (was && campaignStatus(was, now) === "live" && v.campaign.startsAt !== was.startsAt) throw new CheckoutError(409, "A live campaign cannot change its start time.", "live-start");
      if (v.campaign.endsAt <= now) throw new CheckoutError(400, "The end time has already passed.", "past");
      const clash = await overlapping(v.campaign, ref.id);
      if (clash) throw new CheckoutError(409, `“${clash.name}” already runs on those dates. Only one campaign can run at a time.`, "overlap");
    }
    await ref.set({ ...doc(v.campaign), status, createdAt: snap ? snap.data().createdAt || now : now, updatedAt: now, updatedBy: by });
    return json({ ok: true, id: ref.id, status });
  } catch (e) { return errorResponse(e, "admin-campaigns"); }
}
