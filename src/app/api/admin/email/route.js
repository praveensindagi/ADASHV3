import { adminDb, FieldValue } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { sendEmail, esc } from "@/lib/emailer";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { promises as dns } from "node:dns";
import { AUTO_EMAILS, canSwitch, parseFrom } from "@/lib/emailCatalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const DAY = 86_400_000;

// The message is plain text from a person. It is escaped, never treated as HTML.
const wrap = (body) => `<!doctype html><html><body style="margin:0;background:#ffffff;font-family:Inter,Arial,sans-serif;color:#0a0a0a">
<div style="max-width:560px;margin:0 auto;padding:40px 24px">
<div style="font-family:'Bodoni Moda',Georgia,serif;letter-spacing:.32em;font-size:15px;margin-bottom:32px">AMOUR ESTILO</div>
<div style="font-size:15px;line-height:1.7;white-space:pre-wrap">${esc(body)}</div>
<div style="margin-top:40px;padding-top:16px;border-top:1px solid #e4e4e4;font-size:12px;color:#6b6b6b">Amour Estilo · Beauty house, Bengaluru</div>
</div></body></html>`;

// POST /api/admin/email { to, subject, message }  (Bearer: staff ID token)
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const b = await readJson(request);
    const to = String(b.to || "").trim().toLowerCase(), subject = String(b.subject || "").trim(), message = String(b.message || "").trim();
    if (!EMAIL_RE.test(to) || to.length > 200) throw new CheckoutError(400, "Enter a valid email address.", "bad-to");
    if (!subject || subject.length > 150) throw new CheckoutError(400, "Add a subject of up to 150 characters.", "bad-subject");
    if (!message || message.length > 8000) throw new CheckoutError(400, "Write a message of up to 8,000 characters.", "bad-message");
    const db = adminDb();
    // Quiet brake against a stolen session: 40 messages per staff member per day.
    const recent = await db.collection("adminEmails").where("by", "==", staff.email || staff.uid).where("at", ">", Date.now() - DAY).count().get();
    if (recent.data().count >= 40) throw new CheckoutError(429, "Daily limit reached. Try again tomorrow.", "limit");
    const r = await sendEmail({ to, subject, html: wrap(message), text: message, replyTo: process.env.EMAIL_REPLY_TO || undefined });
    const status = r.status === "sent" ? "sent" : r.status === "not_configured" ? "not_configured" : "failed";
    await db.collection("adminEmails").add({ to, subject, message, status, by: staff.email || staff.uid, at: Date.now(), createdAt: FieldValue.serverTimestamp() });
    if (status === "not_configured") throw new CheckoutError(503, "Email sending is not set up on the server (RESEND_API_KEY and EMAIL_FROM).", "not-configured");
    if (status !== "sent") throw new CheckoutError(502, "The email could not be sent. Try again.", "send-failed");
    return json({ ok: true });
  } catch (e) { return errorResponse(e, "admin-email"); }
}

const txt = async (host) => { try { return (await dns.resolveTxt(host)).map((r) => r.join("")); } catch { return []; } };
// What a DNS lookup can prove. "Found" means the record exists, not that every message passes.
async function dnsChecks(domain) {
  if (!domain) return [];
  const [root, dmarc, dkim] = await Promise.all([txt(domain), txt(`_dmarc.${domain}`), txt(`resend._domainkey.${domain}`)]);
  const spf = root.find((r) => /^v=spf1/i.test(r)), dm = dmarc.find((r) => /^v=DMARC1/i.test(r));
  const policy = dm?.match(/p=(\w+)/i)?.[1]?.toLowerCase();
  return [
    { key: "SPF", note: "Who may send for you", ok: Boolean(spf), value: spf ? "Found" : "Missing" },
    { key: "DKIM", note: "Proof the mail is yours", ok: dkim.length > 0, value: dkim.length ? "Found" : "Not found" },
    { key: "DMARC", note: "What to do with fakes", ok: Boolean(dm), value: dm ? (policy === "none" ? "Monitor only" : policy === "quarantine" ? "Quarantine" : policy === "reject" ? "Reject" : "Found") : "Missing" },
  ];
}

async function setup() {
  const db = adminDb(), since = Date.now() - 30 * DAY;
  const from = parseFrom(process.env.EMAIL_FROM);
  const [logs, offs, sentToday] = await Promise.all([
    db.collection("notificationLog").where("createdAt", ">=", new Date(since)).limit(5000).get(),
    db.collection("emailAuto").get(),
    db.collection("adminEmails").where("at", ">", Date.now() - DAY).count().get().catch(() => null),
  ]);
  const off = new Set(offs.docs.filter((d) => d.data().off === true).map((d) => d.id));
  const tally = {}, day = {};
  const dayStart = Date.now() - DAY;
  logs.docs.forEach((d) => {
    const x = d.data(), e = x.event, r = x.result?.email;
    if (!r) return;
    const t = (tally[e] ||= { sent: 0, failed: 0 });
    if (r === "sent") t.sent++; else if (r === "failed") t.failed++;
    const ms = x.createdAt?.toMillis ? x.createdAt.toMillis() : 0;
    if (r === "sent" && ms > dayStart) day.sent = (day.sent || 0) + 1;
  });
  const rows = AUTO_EMAILS.map((a) => { const t = tally[a.event] || { sent: 0, failed: 0 }, n = t.sent + t.failed;
    return { ...a, sent: t.sent, accepted: n ? Math.round((t.sent / n) * 100) : null, on: !off.has(a.event) }; });
  const all = Object.values(tally).reduce((a, t) => ({ sent: a.sent + t.sent, failed: a.failed + t.failed }), { sent: 0, failed: 0 });
  return {
    configured: Boolean(process.env.RESEND_API_KEY && from),
    from: from ? { email: from.email, name: from.name, replyTo: process.env.EMAIL_REPLY_TO || from.email } : null,
    dns: await dnsChecks(from?.domain),
    rows,
    health: { sentToday: (day.sent || 0) + (sentToday?.data().count || 0), failedRate: all.sent + all.failed ? Math.round((all.failed / (all.sent + all.failed)) * 1000) / 10 : 0, sent30: all.sent, failed30: all.failed },
  };
}

// GET: the last 40 messages written from the dashboard.  GET ?view=setup: automatic emails, sender address and health.
export async function GET(request) {
  try {
    await requireStaff(request);
    if (new URL(request.url).searchParams.get("view") === "setup") return json(await setup());
    const snap = await adminDb().collection("adminEmails").orderBy("at", "desc").limit(40).get();
    return json({ rows: snap.docs.map((d) => { const x = d.data(); return { id: d.id, to: x.to, subject: x.subject, status: x.status, by: x.by, at: x.at }; }) });
  } catch (e) { return errorResponse(e, "admin-email"); }
}

// PATCH { event, on }: switch an optional automatic email on or off. Receipts and notices cannot be switched off.
export async function PATCH(request) {
  try {
    const staff = await requireStaff(request);
    const b = await readJson(request), event = String(b.event || "");
    if (!canSwitch(event)) throw new CheckoutError(400, "This email is a receipt or notice and always stays on.", "locked");
    await adminDb().collection("emailAuto").doc(event).set({ off: b.on === false, by: staff.email || staff.uid, at: Date.now() });
    return json({ ok: true });
  } catch (e) { return errorResponse(e, "admin-email"); }
}
