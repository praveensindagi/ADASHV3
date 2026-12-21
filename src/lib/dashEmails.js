import * as K from "@/lib/emailKit";
import { siteUrl } from "@/lib/emailer";

// Emails the dashboard sends, in the same house style as the website's (see emailKit.js).
const first = (n) => String(n || "").split(/\s+/)[0] || "there";
const paras = (body) => String(body || "").split(/\n{2,}/).map((x) => x.trim()).filter(Boolean).map((x) => K.para(x));

/** A message a person on the team typed. Plain text only: it is escaped, never treated as HTML. */
export function adminMessageEmail({ subject, message }) {
  const { html, text } = K.shell({ pre: String(message || "").replace(/\s+/g, " ").slice(0, 90) || subject, parts: [K.eyebrow("A note for you"), ...paras(message), K.para("With warmth,\nThe Amour Estilo team", { mute: true })] });
  return { subject, html, text };
}

/** Asks a client how their session was. One tap on a number opens the feedback page with that rating chosen. */
export function feedbackRequestEmail({ name, link }) {
  const { html, text } = K.shell({ pre: "It takes one tap, and every note is read by our team.", parts: [K.eyebrow("Your session"), K.title(`Thank you, ${first(name)}.`),
    K.para("Thank you for letting us be part of your day. How was your session? One tap is enough."), K.rating(`${link}?rating=`), K.textLink(link, "Add a few words")] });
  return { subject: "How was your session?", html, text };
}

/** The reply to a piece of feedback. `googleUrl` adds a gentle review request when the team chose to ask. */
export function feedbackReplyEmail({ name, reply, googleUrl }) {
  const { html, text } = K.shell({ pre: "Thank you for taking the time. A reply from our team.", parts: [K.eyebrow("From our team"), K.title(`Dear ${first(name)},`), ...paras(reply),
    ...(googleUrl ? [K.textLink(googleUrl, "If you have a moment, a Google review means a great deal to a small house")] : [])] });
  return { subject: "Thank you for your feedback", html, text };
}
