// Server-side Circle data (Admin SDK only; client rules deny all of these).
//   circleInvites/{id}   an invitation: tokenHash (never the token), role, email, expiry, and a timestamp for each step
//   circleAccounts/{id}  a sign-in: email, username, scrypt hash, role, subjectId (museModels or circleCrew id)
//   circleCrew/{id}      a photographer or makeup artist: profile, agreement time, status
import { adminDb } from "@/lib/firebaseAdmin";
import { esc } from "@/lib/emailer";
import { ROLE_LABEL, hashToken } from "@/lib/circlePure";

export const CC = {
  invites: () => adminDb().collection("circleInvites"),
  accounts: () => adminDb().collection("circleAccounts"),
  crew: () => adminDb().collection("circleCrew"),
};

export const portalUrl = () => (process.env.CIRCLE_PORTAL_URL || "https://circle.amourestilo.com").replace(/\/$/, "");
export const inviteLink = (token) => `${portalUrl()}/invite/${token}`;

export async function inviteByToken(token) {
  const t = String(token || "");
  if (t.length < 30 || t.length > 100) return null;
  const q = await CC.invites().where("tokenHash", "==", hashToken(t)).limit(1).get();
  return q.empty ? null : { id: q.docs[0].id, ...q.docs[0].data() };
}

/** What the invited person is allowed to see about her own invitation. */
export const inviteView = (inv, status) => ({ id: inv.id, name: inv.name, email: inv.email, role: inv.role, message: inv.message || "", status, expiresAt: inv.expiresAt, agreedAt: inv.agreedAt || 0, signedAt: inv.signedAt || 0 });

export const accountView = (a) => ({ id: a.id, email: a.email, username: a.username, name: a.name, role: a.role, subjectId: a.subjectId || "", status: a.status || "active" });

export function inviteEmail({ name, role, link, days, message }) {
  const first = esc((name || "").split(" ")[0]);
  const subject = "You are invited to Amour Estilo Circle";
  const text = `Hi ${name.split(" ")[0]},\n\nAmour Estilo has invited you to Circle as a ${ROLE_LABEL[role].toLowerCase()}.\n\n${message ? message + "\n\n" : ""}Read how it works and what you get. If you agree, you sign and make your sign-in. If not, nothing is created.\n\n${link}\n\nThe link is yours alone and stays open for ${days} days.\n\nAmour Estilo, Bengaluru`;
  const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1a1a1a"><p style="letter-spacing:.2em;font-size:11px;text-transform:uppercase;color:#888">Amour Estilo Circle</p><h1 style="font-weight:500;font-size:24px">Hi ${first}, you are invited.</h1><p>We would like you in Circle as a ${esc(ROLE_LABEL[role].toLowerCase())}.</p>${message ? `<p style="border-left:2px solid #ccc;padding-left:12px;color:#555">${esc(message)}</p>` : ""}<p>Read how it works and what you get. If you agree, you sign and make your sign-in. If not, nothing is created.</p><p><a href="${esc(link)}" style="display:inline-block;background:#111;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none">Open your invitation</a></p><p style="color:#888;font-size:12px">This link is yours alone and stays open for ${days} days.</p></div>`;
  return { subject, text, html };
}
