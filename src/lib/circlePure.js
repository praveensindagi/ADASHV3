// Circle invitations: pure rules, no database. Tested in tests/circle.test.mjs.
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const ROLES = ["model", "photographer", "makeup_artist"];
export const ROLE_LABEL = { model: "Model", photographer: "Photographer", makeup_artist: "Makeup artist" };
export const OPEN_DAYS = [3, 7, 14];
const DAY = 86_400_000;

export const newToken = () => randomBytes(32).toString("base64url");
export const hashToken = (t) => createHash("sha256").update(String(t || "")).digest("hex");

/** One status for the table and for the portal, worked out from what has happened. */
export function inviteStatus(inv, now = Date.now()) {
  if (inv.revokedAt) return "revoked";
  if (inv.joinedAt) return "joined";
  if (inv.declinedAt) return "declined";
  if (inv.expiresAt && now > inv.expiresAt) return "expired";
  if (inv.signedAt) return "signed";
  if (inv.agreedAt) return "agreed";
  if (inv.openedAt) return "opened";
  return "sent";
}
export const STATUS_LABEL = { sent: "Sent, not opened", opened: "Read the page, not agreed", agreed: "Agreed, not signed", signed: "Signed, no sign-in yet", joined: "Joined", expired: "Link expired", declined: "Declined", revoked: "Taken back" };

const live = (inv, now) => !["revoked", "joined", "declined", "expired"].includes(inviteStatus(inv, now));
export const canOpen = (inv, now) => live(inv, now);
export const canAgree = (inv, now) => live(inv, now) && !inv.signedAt;
export const canSign = (inv, now) => live(inv, now) && Boolean(inv.agreedAt) && !inv.signedAt;
export const canCreateAccount = (inv, now) => live(inv, now) && Boolean(inv.signedAt);

export function validateInvite(b, now = Date.now()) {
  const name = String(b?.name || "").trim().replace(/\s+/g, " ");
  const email = String(b?.email || "").trim().toLowerCase();
  const role = String(b?.role || "");
  const days = Number(b?.days ?? 7);
  const message = String(b?.message || "").replace(/[\u0000-\u001f]/g, " ").trim();
  if (name.length < 2 || name.length > 80) return { ok: false, error: "Write her or his name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "That email does not look right." };
  if (!ROLES.includes(role)) return { ok: false, error: "Choose a role." };
  if (!OPEN_DAYS.includes(days)) return { ok: false, error: "Choose how long the link stays open: 3, 7 or 14 days." };
  if (message.length > 200) return { ok: false, error: "Keep the personal line under 200 characters." };
  return { ok: true, value: { name, email, role, days, message, expiresAt: now + days * DAY } };
}

export function passwordProblem(p) {
  const s = String(p || "");
  if (s.length < 10) return "Use at least 10 characters.";
  if (!/[A-Z]/.test(s)) return "Add a capital letter.";
  if (!/[a-z]/.test(s)) return "Add a small letter.";
  if (!/[0-9]/.test(s)) return "Add a number.";
  if (!/[^A-Za-z0-9]/.test(s)) return "Add a symbol.";
  if (s.length > 200) return "That is too long.";
  return "";
}
export const normUsername = (u) => String(u || "").trim().toLowerCase();
export const usernameProblem = (u) => (/^[a-z0-9_]{3,20}$/.test(normUsername(u)) ? "" : "Use 3 to 20 letters, numbers or underscores.");

export function hashPassword(p) {
  const salt = randomBytes(16);
  return `s1$${salt.toString("base64url")}$${scryptSync(String(p), salt, 64).toString("base64url")}`;
}
export function verifyPassword(p, stored) {
  const [v, s, h] = String(stored || "").split("$");
  if (v !== "s1" || !s || !h) return false;
  const want = Buffer.from(h, "base64url");
  const got = scryptSync(String(p), Buffer.from(s, "base64url"), want.length);
  return want.length === got.length && timingSafeEqual(want, got);
}
