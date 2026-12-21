// Server-side Circle data (Admin SDK only; client rules deny all of these).
//   circleInvites/{id}   an invitation: tokenHash (never the token), role, email, expiry, and a timestamp for each step
//   circleAccounts/{id}  a sign-in: email, username, scrypt hash, role, subjectId (museModels or circleCrew id)
//   circleCrew/{id}      a photographer or makeup artist: profile, agreement time, status
import { adminDb } from "@/lib/firebaseAdmin";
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

export { inviteEmail } from "@/lib/circleEmails";
