import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { FieldValue, Timestamp, getFirestore } from "firebase-admin/firestore";

// Server-only Firebase Admin. It bypasses Firestore rules, so it is used ONLY by the payment routes
// (price checks, writing paid bookings, issuing gift cards). Set FIREBASE_SERVICE_ACCOUNT_KEY to the
// service-account JSON (raw JSON, or the same JSON base64-encoded; base64 is easier on Vercel).
function loadServiceAccount() {
  const raw = (process.env.FIREBASE_SERVICE_ACCOUNT_KEY || "").trim();
  if (!raw) throw new Error("FIREBASE_ADMIN_NOT_CONFIGURED");
  const text = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  const json = JSON.parse(text);
  if (json.private_key) json.private_key = String(json.private_key).replace(/\\n/g, "\n");
  return json;
}

function adminApp() {
  if (getApps().length) return getApp();
  return initializeApp({ credential: cert(loadServiceAccount()) });
}

export const adminDb = () => getFirestore(adminApp());
export const adminAuth = () => getAuth(adminApp());
export { FieldValue, Timestamp };
