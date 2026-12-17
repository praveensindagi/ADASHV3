import test from "node:test";
import assert from "node:assert/strict";
import * as c from "../src/lib/circlePure.js";

const T = 1_000_000;
test("token is long, unique, hashed", () => {
  const a = c.newToken(), b = c.newToken();
  assert.notEqual(a, b); assert.ok(a.length >= 43);
  assert.match(c.hashToken(a), /^[0-9a-f]{64}$/); assert.notEqual(c.hashToken(a), a);
});
test("status follows what happened", () => {
  const i = { expiresAt: T + 1000 };
  assert.equal(c.inviteStatus(i, T), "sent");
  assert.equal(c.inviteStatus({ ...i, openedAt: 1 }, T), "opened");
  assert.equal(c.inviteStatus({ ...i, openedAt: 1, agreedAt: 2 }, T), "agreed");
  assert.equal(c.inviteStatus({ ...i, signedAt: 3 }, T), "signed");
  assert.equal(c.inviteStatus({ ...i, joinedAt: 4 }, T), "joined");
  assert.equal(c.inviteStatus(i, T + 2000), "expired");
  assert.equal(c.inviteStatus({ ...i, joinedAt: 4 }, T + 2000), "joined");
  assert.equal(c.inviteStatus({ ...i, declinedAt: 1 }, T), "declined");
  assert.equal(c.inviteStatus({ ...i, openedAt: 1, revokedAt: 5 }, T), "revoked");
});
test("guards enforce the order", () => {
  const i = { expiresAt: T + 1000 };
  assert.equal(c.canSign(i, T), false);
  assert.equal(c.canSign({ ...i, agreedAt: 1 }, T), true);
  assert.equal(c.canCreateAccount({ ...i, agreedAt: 1 }, T), false);
  assert.equal(c.canCreateAccount({ ...i, agreedAt: 1, signedAt: 2 }, T), true);
  assert.equal(c.canCreateAccount({ ...i, signedAt: 2 }, T + 5000), false);
  assert.equal(c.canCreateAccount({ ...i, signedAt: 2, joinedAt: 3 }, T), false);
  assert.equal(c.canAgree({ ...i, revokedAt: 1 }, T), false);
});
test("validateInvite", () => {
  const ok = c.validateInvite({ name: " Sana  Khan ", email: "Sana@Demo.test", role: "model", days: 7 }, T);
  assert.ok(ok.ok); assert.equal(ok.value.email, "sana@demo.test"); assert.equal(ok.value.name, "Sana Khan"); assert.equal(ok.value.expiresAt, T + 7 * 86_400_000);
  for (const bad of [{ name: "A" }, { name: "Ab", email: "x" }, { name: "Ab", email: "a@b.co", role: "admin" }, { name: "Ab", email: "a@b.co", role: "model", days: 30 }, { name: "Ab", email: "a@b.co", role: "model", message: "x".repeat(201) }])
    assert.equal(c.validateInvite(bad, T).ok, false);
});
test("password rules and hashing", () => {
  assert.ok(c.passwordProblem("short")); assert.ok(c.passwordProblem("alllowercase1!")); assert.ok(c.passwordProblem("NoSymbol12345"));
  assert.equal(c.passwordProblem("Demo-pass-123"), "");
  const h = c.hashPassword("Demo-pass-123");
  assert.ok(c.verifyPassword("Demo-pass-123", h)); assert.equal(c.verifyPassword("wrong", h), false); assert.equal(c.verifyPassword("x", "junk"), false);
});
test("username", () => { assert.equal(c.usernameProblem("sana_k"), ""); assert.ok(c.usernameProblem("a b")); assert.ok(c.usernameProblem("ab")); });
