import test from "node:test";
import assert from "node:assert/strict";
import { AUTO_EMAILS, canSwitch, parseFrom } from "../src/lib/emailCatalog.js";
test("receipts cannot be switched off, reminders can", () => {
  assert.equal(canSwitch("booking-confirmed"), false);
  assert.equal(canSwitch("refund-issued"), false);
  assert.equal(canSwitch("appt-tomorrow"), true);
  assert.equal(canSwitch("made-up"), false);
});
test("every event is listed once", () => { const e = AUTO_EMAILS.map((x) => x.event); assert.equal(new Set(e).size, e.length); });
test("parseFrom", () => {
  assert.deepEqual(parseFrom('Amour Estilo <Bonjour@AmourEstilo.com>'), { name: "Amour Estilo", email: "bonjour@amourestilo.com", domain: "amourestilo.com" });
  assert.equal(parseFrom("nonsense"), null);
});
