import { randomBytes } from "node:crypto";
import { adminDb, FieldValue } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { sendEmail, esc } from "@/lib/emailer";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { summarize, cleanNote } from "@/lib/feedbackPure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const siteUrl = () => (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "https://amourestilo.com").replace(/\/+$/, "");
const refOf = (id) => `AE-${String(id).slice(0, 6).toUpperCase()}`;
const rowOf = (d) => {
  const x = d.data();
  return { id: d.id, ref: x.ref || refOf(d.id), name: x.name || "", email: x.email || "", phone: x.phone || "", look: x.look || "", sessionDate: x.sessionDate || "", rating: x.rating || 0, tags: x.tags || [], note: x.note || "",
    clientAllowed: x.clientAllowed === true, showOnWebsite: x.showOnWebsite === true, featured: x.featured === true, askGoogle: x.askGoogle === true, reply: x.reply || "", repliedAt: x.repliedAt || 0, at: x.at || 0 };
};
const wrap = (body, extra) => `<!doctype html><html><body style="margin:0;background:#ffffff;font-family:Inter,Arial,sans-serif;color:#0a0a0a">
<div style="max-width:560px;margin:0 auto;padding:40px 24px"><div style="font-family:'Bodoni Moda',Georgia,serif;letter-spacing:.32em;font-size:15px;margin-bottom:32px">AMOUR ESTILO</div>
<div style="font-size:15px;line-height:1.7;white-space:pre-wrap">${esc(body)}</div>${extra || ""}
<div style="margin-top:40px;padding-top:16px;border-top:1px solid #e4e4e4;font-size:12px;color:#6b6b6b">Amour Estilo · Beauty house, Bengaluru</div></div></body></html>`;

// GET: feedback newest first with the summary numbers.   GET ?id=  adds the session details for one response.
export async function GET(request) {
  try {
    await requireStaff(request);
    const db = adminDb();
    const id = new URL(request.url).searchParams.get("id");
    if (id) {
      const fb = await db.collection("feedback").doc(id).get();
      if (!fb.exists) throw new CheckoutError(404, "No such feedback.", "unknown");
      const row = rowOf(fb);
      const [b, prior] = await Promise.all([db.collection("bookings").doc(id).get(), row.email ? db.collection("orders").where("email", "==", row.email).limit(20).get() : null]);
      const bd = b.exists ? b.data() : {};
      return json({ row, booking: { time: bd.preferredTime || "", dateKey: bd.dateKey || "", service: bd.service || "" }, earlierVisits: prior ? Math.max(0, prior.size - 1) : 0 });
    }
    const [snap, reqs] = await Promise.all([db.collection("feedback").orderBy("at", "desc").limit(200).get(), db.collection("feedbackRequests").count().get()]);
    const rows = snap.docs.map(rowOf);
    return json({ rows, summary: summarize(rows, reqs.data().count), googleReviewUrl: Boolean(process.env.GOOGLE_REVIEW_URL) });
  } catch (e) { return errorResponse(e, "admin-feedback"); }
}

// POST { id, reply }                     saves a reply and emails it to the client
// POST { id, showOnWebsite?, featured?, askGoogle? }   switches. The website only ever shows 5-star feedback the client allowed.
// POST { action: "request", bookingId, send? }          makes a one-time rating link for a booking (and emails it when send is true)
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const b = await readJson(request);
    const db = adminDb();
    const by = staff.email || staff.uid;

    if (b.action === "request") {
      const bs = await db.collection("bookings").doc(String(b.bookingId || "")).get();
      if (!bs.exists) throw new CheckoutError(404, "No such booking.", "unknown");
      const d = bs.data();
      const existing = await db.collection("feedbackRequests").where("bookingId", "==", bs.id).limit(1).get();
      let token = existing.empty ? "" : existing.docs[0].id;
      if (!token) {
        token = randomBytes(18).toString("base64url");
        await db.collection("feedbackRequests").doc(token).set({ bookingId: bs.id, ref: refOf(bs.id), name: d.fullName || "", email: d.email || "", phone: d.phone || "", look: d.look || d.service || "", sessionDate: d.dateKey || "", answered: false, requestedAt: Date.now(), by, createdAt: FieldValue.serverTimestamp() });
      }
      const link = `${siteUrl()}/feedback/${token}`;
      let sent = "not_sent";
      if (b.send === true) {
        if (!d.email) throw new CheckoutError(400, "This booking has no email address.", "no-email");
        const text = `Hello ${String(d.fullName || "").split(/\s+/)[0] || "there"},\n\nThank you for letting us be part of your day. How was your session? It takes one tap:\n\n${link}`;
        sent = (await sendEmail({ to: d.email, subject: "How was your session?", html: wrap(text), text })).status;
        if (sent !== "sent") throw new CheckoutError(sent === "not_configured" ? 503 : 502, sent === "not_configured" ? "Email sending is not set up on the server (RESEND_API_KEY and EMAIL_FROM)." : "The email could not be sent. Try again.", "send-failed");
      }
      return json({ ok: true, link, sent });
    }

    const ref = db.collection("feedback").doc(String(b.id || ""));
    const snap = await ref.get();
    if (!snap.exists) throw new CheckoutError(404, "No such feedback.", "unknown");
    const x = snap.data();

    if (typeof b.reply === "string") {
      const reply = cleanNote(b.reply);
      if (!reply) throw new CheckoutError(400, "Write a reply first.", "empty");
      let status = "saved";
      if (x.email) {
        const google = b.askGoogle === true && process.env.GOOGLE_REVIEW_URL ? `<p style="margin-top:24px;font-size:14px">If you have a moment, a Google review means a great deal to a small house: <a href="${esc(process.env.GOOGLE_REVIEW_URL)}" style="color:#0a0a0a">leave a review</a>.</p>` : "";
        const r = await sendEmail({ to: x.email, subject: "Thank you for your feedback", html: wrap(reply, google), text: reply, replyTo: process.env.EMAIL_REPLY_TO || undefined });
        status = r.status === "sent" ? "sent" : r.status;
      }
      await ref.update({ reply, repliedAt: Date.now(), repliedBy: by, replyEmail: status });
      return json({ ok: true, email: status });
    }

    const patch = {};
    for (const k of ["showOnWebsite", "featured", "askGoogle"]) if (typeof b[k] === "boolean") patch[k] = b[k];
    if ((patch.showOnWebsite || patch.featured) && !(x.rating === 5 && x.clientAllowed === true && x.note)) {
      throw new CheckoutError(409, "Only 5-star feedback with words the client allowed us to share can go on the website.", "not-allowed");
    }
    if (patch.featured) patch.showOnWebsite = true;
    if (patch.showOnWebsite === false) patch.featured = false;
    if (!Object.keys(patch).length) throw new CheckoutError(400, "Nothing to change.", "empty");
    await ref.update(patch);
    return json({ ok: true });
  } catch (e) { return errorResponse(e, "admin-feedback"); }
}
