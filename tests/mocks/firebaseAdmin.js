// In-memory stand-in for firebase-admin. A test "ID token" is just JSON claims, so each test controls who is signed in.
export const adminAuth = () => ({
  verifyIdToken: async (t) => { try { return JSON.parse(t); } catch { throw new Error("bad token"); } },
  verifySessionCookie: async (v) => { try { return JSON.parse(v); } catch { throw new Error("bad cookie"); } },
  createSessionCookie: async (t) => t,
  revokeRefreshTokens: async () => {},
});
const noop = { add: async () => {}, doc: () => noop, set: async () => {}, collection: () => noop };
export const adminDb = () => noop;
export const FieldValue = { serverTimestamp: () => "ts" };
export const Timestamp = { now: () => "now" };
