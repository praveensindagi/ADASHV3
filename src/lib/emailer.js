
// Optional transactional email through Resend (https://resend.com). If RESEND_API_KEY is not set the
// payment still completes; the caller records "not_configured" and the customer sees the details on screen.
//   RESEND_API_KEY=re_...
//   EMAIL_FROM="Amour Estilo <bookings@amourestilo.com>"   (domain must be verified in Resend)
export async function sendEmail({ to, subject, html, text, replyTo, attachments }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { status: "not_configured" };
  if (!to) return { status: "no_recipient" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}), ...(attachments?.length ? { attachments } : {}) }),
    });
    if (!res.ok) {
      console.error("[email] Resend rejected the message:", res.status, (await res.text()).slice(0, 300));
      return { status: "failed" };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("[email] Could not reach Resend:", err?.message);
    return { status: "failed" };
  }
}

export const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || "https://amourestilo.com").replace(/\/$/, "");
