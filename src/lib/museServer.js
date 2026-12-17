// Server-side Muse data. Everything here runs with the Admin SDK: client rules deny all access to these collections.
//   config/muse            pool %, split method, GST, promo %, referral amount, payout day
//   museModels/{id}        a model: name, email, code, share, status, profile, agreement, masked bank
//   museBank/{id}          her full bank details (never sent to the dashboard page, only revealed one at a time and logged)
//   museShoots/{id}        a shoot: details, called models, mood board versions, answers, call sheet
//   museLedger/{YYYY-MM}   a month: the snapshot the portal shows, closed or open, and who has been paid
//   museAgreements/{id}    a signed agreement: text fingerprint, time, name typed
//   museLog/{auto}         append only: who, when, what, before, after, reason
import { adminDb, FieldValue } from "@/lib/firebaseAdmin";
import { CheckoutError } from "@/lib/checkout/shared";
import { normalizeMuse, isMonth, nextMonth, payDate, shootState, shootsLeft, profileChecklist, latestMood } from "@/lib/musePure";
import { timingSafeEqual } from "node:crypto";

export const COL = {
  config: () => adminDb().collection("config").doc("muse"),
  models: () => adminDb().collection("museModels"),
  bank: () => adminDb().collection("museBank"),
  shoots: () => adminDb().collection("museShoots"),
  ledger: () => adminDb().collection("museLedger"),
  agreements: () => adminDb().collection("museAgreements"),
  log: () => adminDb().collection("museLog"),
};

export const bad = (msg, code = "invalid") => new CheckoutError(400, msg, code);
export const str = (v, max = 200) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
export const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Appends to the log. Never edited, never deleted. */
export function logChange(by, what, before, after, reason = "") {
  return COL.log().add({ at: Date.now(), by, what, before: before ?? null, after: after ?? null, reason: str(reason, 300), ts: FieldValue.serverTimestamp() });
}

export async function getConfig() { const s = await COL.config().get(); return normalizeMuse(s.exists ? s.data() : null); }
export const docs = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));

/** A model as the dashboard sees her: the bank is only ever masked. */
export function publicModel(m) {
  const { bank, ...rest } = m;
  return { ...rest, bank: bank ? { holder: bank.holder || "", last4: bank.last4 || "", ifsc: bank.ifsc || "" } : null };
}

/** Bearer check for the member portal. Compares in constant time. */
export function requirePortal(request) {
  const want = process.env.MUSE_PORTAL_TOKEN || "";
  const m = /^Bearer (.+)$/.exec(request.headers.get("authorization") || "");
  if (!want || want.length < 24 || !m) throw new CheckoutError(401, "Not allowed.", "unauthenticated");
  const a = Buffer.from(m[1]), b = Buffer.from(want);
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new CheckoutError(401, "Not allowed.", "unauthenticated");
}

export async function modelByEmail(email) {
  const e = str(email, 200).toLowerCase();
  if (!emailOk(e)) return null;
  const q = await COL.models().where("email", "==", e).limit(1).get();
  return q.empty ? null : { id: q.docs[0].id, ...q.docs[0].data() };
}

/** Everything one model may see. Only her own lines, and published shoots she is called to. */
export async function memberView(model, nowMs = Date.now()) {
  const cfg = await getConfig();
  const [ledgerSnap, shootSnap] = await Promise.all([COL.ledger().get(), COL.shoots().where("published", "==", true).get()]);
  const months = docs(ledgerSnap).filter((l) => isMonth(l.id)).sort((a, b) => (a.id < b.id ? 1 : -1)).slice(0, 24).map((l) => {
    const s = l.snapshot || {};
    const line = (s.lines || {})[model.id] || null;
    const paid = (l.paid || {})[model.id] || null;
    return {
      month: l.id, closed: Boolean(l.closed), status: paid ? "paid" : l.closed ? "closed" : "open", payDate: payDate(l.id, cfg.payoutDay),
      net: s.netPaise || 0, pool: s.poolPaise || 0, shareBp: cfg.split === "equal" ? 0 : model.shareBp || 0, split: cfg.split,
      days: (s.days || []).map((d) => ({ date: d.date, net: d.netPaise })),
      line, paid: paid ? { ref: paid.ref, at: paid.at } : null,
    };
  }).filter((m) => m.line);
  const allShoots = docs(shootSnap);
  const shoots = allShoots.filter((s) => (s.calledIds || []).includes(model.id)).sort((a, b) => (a.date < b.date ? 1 : -1)).map((s) => {
    const l = latestMood(s);
    const mine = (s.answers || {})[model.id] || null;
    return {
      id: s.id, title: s.title, date: s.date, callTime: s.callTime, place: s.place, brief: s.brief, state: shootState(s),
      models: (s.calledIds || []).length, called: (s.calledNames || []).filter(Boolean),
      mood: l ? { v: l.v, at: l.at, note: l.note || "", items: l.items || [], previous: (s.mood || []).length - 1 } : null,
      answer: mine ? { v: mine.v, answer: mine.answer, note: mine.note || "", at: mine.at } : null,
      needsAnswer: Boolean(l) && (!mine || mine.v !== l.v) && !s.shotAt,
      mySlot: (s.callSheet || []).find((c) => c.modelId === model.id) || null,
    };
  });
  const checklist = profileChecklist(model);
  return {
    found: true,
    model: { id: model.id, name: model.name, code: model.code || "", status: model.status, fromMonth: model.fromMonth || "", agreementAt: model.agreementAt || "", idChecked: Boolean(model.idChecked) },
    profile: model.profile || {}, bank: model.bank ? { holder: model.bank.holder || "", last4: model.bank.last4 || "", ifsc: model.bank.ifsc || "" } : null,
    checklist,
    config: { poolBp: cfg.poolBp, split: cfg.split, payoutDay: cfg.payoutDay, discountPct: cfg.discountPct, shootsPerYear: cfg.shootsPerYear, promoBp: cfg.promoBp, referralPaise: cfg.referralPaise },
    shootsLeft: shootsLeft(model, allShoots.filter((s) => s.published), cfg, nowMs),
    months, shoots, serverTime: nowMs,
  };
}
export { nextMonth };
