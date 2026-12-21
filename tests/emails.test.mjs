import test from "node:test";
import assert from "node:assert/strict";
import { inviteEmail, joinedEmail, crewAssignedEmail, crewPaidEmail } from "../src/lib/circleEmails.js";
import { adminMessageEmail, feedbackRequestEmail, feedbackReplyEmail } from "../src/lib/dashEmails.js";

const shoot = { title: "Bridal Editorial", date: "9 January", callTime: "8:00 AM", place: "Indiranagar" };
const all = [
  inviteEmail({ name: "Ananya Rao", role: "model", link: "https://circle.amourestilo.com/invite/abc", days: 7, message: "We loved your portfolio." }),
  inviteEmail({ name: "Ravi", role: "photographer", link: "https://circle.amourestilo.com/invite/abc", days: 3 }),
  joinedEmail({ name: "Ananya Rao", role: "model", username: "ananya_r" }),
  crewAssignedEmail({ name: "Ravi", shoot, feePaise: 600000 }),
  crewPaidEmail({ name: "Ravi", shoot, feePaise: 600000, reference: "UTR12345" }),
  adminMessageEmail({ subject: "Hello", message: "First paragraph.\n\nSecond paragraph." }),
  feedbackRequestEmail({ name: "Asha Rao", link: "https://amourestilo.com/feedback/tok" }),
  feedbackReplyEmail({ name: "Asha Rao", reply: "Thank you.", googleUrl: "https://g.page/x" }),
];
test("every dashboard email has a subject, a preview line, plain text, is responsive and small", () => {
  for (const m of all) {
    assert.ok(m.subject && m.subject.length <= 78);
    assert.ok(m.html.includes("AMOUR ESTILO") && m.text.length > 30);
    assert.match(m.html, /display:none;max-height:0;overflow:hidden/);
    assert.match(m.html, /max-width:620px/); assert.match(m.html, /prefers-color-scheme:dark/);
    assert.ok(Buffer.byteLength(m.html) < 60 * 1024);
    assert.ok(!/!/.test(m.text.replace(/https?:\/\/\S+/g, "")));
  }
});
test("the invitation names the link and promises no terms", () => {
  const m = all[0];
  assert.ok(m.html.includes("https://circle.amourestilo.com/invite/abc") && m.text.includes("/invite/abc"));
  assert.ok(!/\[CONFIRM/.test(m.html) && !/40%/.test(m.html));
});
test("a typed message is escaped, never treated as HTML", () => {
  const m = adminMessageEmail({ subject: "x", message: "<script>alert(1)</script> hi" });
  assert.ok(!m.html.includes("<script>alert"));
  const f = feedbackReplyEmail({ name: "<b>x</b>", reply: "<img src=x onerror=y>" });
  assert.ok(!f.html.includes("<img src=x") && !f.html.includes("<b>x</b>"));
});
test("the feedback email links 1 to 5 to the feedback page", () => {
  const m = feedbackRequestEmail({ name: "A", link: "https://amourestilo.com/feedback/tok" });
  for (let n = 1; n <= 5; n++) assert.ok(m.html.includes(`https://amourestilo.com/feedback/tok?rating=${n}`));
});

import { inviteEmail as __inv } from "../src/lib/circleEmails.js";
test("each Circle role gets its own invitation about what it earns", () => {
  const a = { name: "Ana", link: "https://circle.amourestilo.com/invite/x", days: 7 };
  const m = __inv({ ...a, role: "model" }), p = __inv({ ...a, role: "photographer" }), k = __inv({ ...a, role: "makeup_artist" });
  assert.match(m.html, /promo code/i); assert.doesNotMatch(m.html, /5,000|5%/);
  assert.match(p.html, /5%/); assert.match(p.subject, /photographer/i);
  assert.match(k.html, /₹5,000|&#8377;5,000|5,000/); assert.match(k.subject, /makeup artist/i);
  assert.notEqual(m.subject, p.subject);
});

test("the brand ambassador invitation names the pool, the code and referrals", () => {
  const e = __inv({ name: "Riya Menon", role: "brand_ambassador", link: "https://circle.amourestilo.com/invite/x", days: 7 });
  assert.match(e.subject, /brand ambassador/i);
  assert.match(e.html, /pool/i); assert.match(e.html, /promo code/i); assert.match(e.html, /referr/i);
});
