import test from "node:test";
import assert from "node:assert/strict";
import { gstinValid, maskGstin } from "../src/lib/finance/gstin.js";
import { billInput, Invalid } from "../src/lib/finance/validate.js";

const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
const later = new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10);
const base = { vendor: "M·A·C Cosmetics", billNo: "MAC-26-1184", date: today, category: "products", amount: "31400", gstPaid: "4790", vendorGstin: "27AAACM1234B1Z6", paidBy: "bank_transfer", payNow: true };
const msg = (b) => { try { billInput(b); return ""; } catch (e) { assert.ok(e instanceof Invalid); return e.message; } };

test("GSTIN: checksum catches a mistyped number", () => {
  assert.equal(gstinValid("27AAACM1234B1Z6"), true);
  assert.equal(gstinValid("27aaacm1234b1z6"), true, "lower case is accepted");
  assert.equal(gstinValid("27AAACM1234B1Z7"), false, "wrong check character");
  assert.equal(gstinValid("27AAACM1234B1Y6"), false, "14th character must be Z");
  assert.equal(gstinValid("27AAACM1234B1Z"), false, "too short");
  assert.equal(gstinValid(""), false);
  assert.equal(maskGstin("27AAACM1234B1Z6"), "27AAAC•••••••Z6");
  assert.equal(maskGstin(""), "");
});

test("bill: paid now is cleaned to whole paise", () => {
  const r = billInput(base);
  assert.equal(r.amount, 3140000); assert.equal(r.gstPaid, 479000); assert.equal(r.payNow, true); assert.equal(r.dueDate, null);
  assert.equal(r.vendorGstin, "27AAACM1234B1Z6"); assert.equal(r.paidBy, "bank_transfer");
});

test("bill: pay later needs a sensible due date", () => {
  const r = billInput({ ...base, payNow: false, dueDate: later });
  assert.equal(r.dueDate, later); assert.equal(r.paidBy, null);
  assert.match(msg({ ...base, payNow: false }), /due/i);
  assert.match(msg({ ...base, payNow: false, dueDate: "2000-01-01" }), /before/i);
});

test("bill: GST needs a valid GSTIN, a bill number and a vendor", () => {
  assert.match(msg({ ...base, vendorGstin: "" }), /GSTIN/);
  assert.equal(msg({ ...base, vendorGstin: "", gstPaid: "0" }), "");
  assert.match(msg({ ...base, vendorGstin: "27AAACM1234B1Z7" }), /GSTIN/);
  assert.match(msg({ ...base, billNo: " " }), /Bill number/);
  assert.match(msg({ ...base, vendor: "" }), /Vendor/);
  assert.match(msg({ ...base, gstPaid: "99999" }), /more than/);
  assert.match(msg({ ...base, category: "nope" }), /category/i);
});
