import test from "node:test";
import assert from "node:assert/strict";
import { cleanRating, cleanTags, cleanNote, isPublic, shortName, summarize, TOKEN_RE, NOTE_MAX } from "../src/lib/feedbackPure.js";

test("rating, tags and note are cleaned", () => {
  assert.equal(cleanRating(5), 5); assert.equal(cleanRating("3"), 3);
  assert.equal(cleanRating(0), 0); assert.equal(cleanRating(6), 0); assert.equal(cleanRating("x"), 0);
  assert.deepEqual(cleanTags(["On time", "On time", "Nope", "Products"]), ["On time", "Products"]);
  assert.deepEqual(cleanTags("On time"), []);
  assert.equal(cleanNote("  hi\u0000 there  "), "hi there");
  assert.equal(cleanNote("a".repeat(900)).length, NOTE_MAX);
});

test("only allowed, switched-on, 5-star feedback with words is public", () => {
  const ok = { rating: 5, clientAllowed: true, showOnWebsite: true, note: "Lovely." };
  assert.equal(isPublic(ok), true);
  assert.equal(isPublic({ ...ok, rating: 4 }), false);
  assert.equal(isPublic({ ...ok, clientAllowed: false }), false);
  assert.equal(isPublic({ ...ok, showOnWebsite: false }), false);
  assert.equal(isPublic({ ...ok, note: "" }), false);
  assert.equal(isPublic(null), false);
});

test("names are shortened to first name and initial", () => {
  assert.equal(shortName("Aarushi Gupta"), "Aarushi G.");
  assert.equal(shortName("Divya"), "Divya");
  assert.equal(shortName("Mary Ann van Dyke"), "Mary D.");
  assert.equal(shortName(""), "A client");
});

test("summary: average, recommend, needs reply, mentions, response rate", () => {
  const rows = [
    { rating: 5, tags: ["On time"], reply: "", at: 300 }, { rating: 5, tags: ["On time", "Products"], reply: "thanks", at: 200 },
    { rating: 3, tags: ["Punctuality"], reply: "", at: 100 }, { rating: 4, tags: [], reply: "x", at: 400 },
  ];
  const s = summarize(rows, 8);
  assert.equal(s.count, 4); assert.equal(s.avg, 4.3); assert.equal(s.recommendPct, 75);
  assert.equal(s.needsReply, 2); assert.equal(s.oldestOpenAt, 100); assert.equal(s.responseRate, 50);
  assert.deepEqual(s.mentions[0], { tag: "On time", count: 2 });
  assert.deepEqual(summarize([], 0), { count: 0, avg: 0, recommendPct: 0, needsReply: 0, oldestOpenAt: 0, responseRate: 0, mentions: [] });
});

test("tokens: only long url-safe strings", () => {
  assert.equal(TOKEN_RE.test("a".repeat(24)), true);
  assert.equal(TOKEN_RE.test("short"), false);
  assert.equal(TOKEN_RE.test("../../etc/passwd/aaaaaaaaaaaa"), false);
});
