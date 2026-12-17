import test from "node:test";
import assert from "node:assert/strict";
import { MEDIA_SLOTS, SLOT_BY_KEY, normalizeMedia, validateMedia, publicMedia, currentLinks, mediaActive } from "../src/lib/mediaPure.js";

test("every place has a unique key and a kind", () => {
  const keys = MEDIA_SLOTS.map((s) => s.key);
  assert.equal(new Set(keys).size, keys.length);
  for (const s of MEDIA_SLOTS) assert.ok(s.kind === "film" || s.kind === "picture");
});
test("links must be https or start with a slash", () => {
  assert.equal(normalizeMedia({ image: "http://x.com/a.jpg" }).image, "");
  assert.equal(normalizeMedia({ image: "javascript:alert(1)" }).image, "");
  assert.equal(normalizeMedia({ image: "https://x.com/a.jpg" }).image, "https://x.com/a.jpg");
  assert.equal(normalizeMedia({ image: "/media/a.webp" }).image, "/media/a.webp");
});
test("a picture needs its link, a film needs the wide link", () => {
  assert.equal(validateMedia("booking-side", {}).ok, false);
  assert.equal(validateMedia("booking-side", { image: "http://x.com/a.jpg" }).ok, false);
  assert.equal(validateMedia("booking-side", { image: "https://x.com/a.jpg" }).ok, true);
  assert.equal(validateMedia("hero", { mobile: "https://x.com/m.mp4" }).ok, false);
  assert.equal(validateMedia("hero", { desktop: "https://x.com/d.mp4" }).ok, true);
  assert.equal(validateMedia("nope", { image: "https://x.com/a.jpg" }).ok, false);
});
test("dates must run forwards", () => {
  assert.equal(validateMedia("looks-banner", { image: "https://x.com/a.jpg", startsAt: 2000, endsAt: 1000 }).ok, false);
});
test("the website only gets active overrides", () => {
  const slots = {
    "looks-banner": { image: "https://x.com/a.jpg", alt: "Looks", focus: "top" },
    "gift-banner": { image: "https://x.com/b.jpg", startsAt: 5000 },
    hero: { desktop: "https://x.com/h.mp4" },
    "press-portrait": { image: "http://bad.example/p.jpg" },
  };
  const out = publicMedia(slots, 1000);
  assert.deepEqual(Object.keys(out).sort(), ["hero", "looks-banner"]);
  assert.equal(out["looks-banner"].focus, "top");
  assert.equal(out.hero.mobile, "");
  assert.ok(publicMedia(slots, 6000)["gift-banner"]);
  assert.equal(mediaActive({ endsAt: 10 }, 20), false);
});
test("current links show the built-in file until a link is set", () => {
  assert.equal(currentLinks(SLOT_BY_KEY["press-portrait"], null, 0).source, "builtin");
  assert.equal(currentLinks(SLOT_BY_KEY["booking-side"], null, 0).source, "empty");
  const c = currentLinks(SLOT_BY_KEY["hero"], { desktop: "https://x.com/h.mp4" }, 0);
  assert.equal(c.source, "link"); assert.equal(c.links[0][1], "https://x.com/h.mp4");
});
