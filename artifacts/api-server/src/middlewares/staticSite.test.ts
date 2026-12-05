import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * A link pasted out of a sentence keeps the sentence's full stop
 * (jematellhomes.com/gallery.), and visitors landed on the 404 page for it.
 * These read the target against a small export of their own, since the
 * module reads STATIC_DIR and REDIRECTS_FILE when it loads.
 */
const dir = mkdtempSync(join(tmpdir(), "static-site-"));
const out = join(dir, "out");
mkdirSync(join(out, "faq"), { recursive: true });
writeFileSync(join(out, "index.html"), "home");
writeFileSync(join(out, "gallery.html"), "gallery");
writeFileSync(join(out, "floor-plans.html"), "floor plans");
writeFileSync(join(out, "faq", "some-answer.html"), "answer");
writeFileSync(join(out, "404.html"), "missing");
writeFileSync(join(dir, "redirects.json"), JSON.stringify({ "/aboutus": "/about" }));
process.env["STATIC_DIR"] = out;
process.env["REDIRECTS_FILE"] = join(dir, "redirects.json");

const { trailingPunctuationTarget } = await import("./staticSite.js");

test("a page's address with a sentence's punctuation goes to the page", () => {
  assert.equal(trailingPunctuationTarget("/gallery."), "/gallery");
  assert.equal(trailingPunctuationTarget("/floor-plans."), "/floor-plans");
  assert.equal(trailingPunctuationTarget("/faq/some-answer),"), "/faq/some-answer");
  assert.equal(trailingPunctuationTarget("/gallery/."), "/gallery");
  assert.equal(trailingPunctuationTarget("/gallery”"), "/gallery");
});

test("an old address with punctuation lands on its redirect target in one hop", () => {
  assert.equal(trailingPunctuationTarget("/aboutus."), "/about");
});

test("anything that is not a page still 404s", () => {
  assert.equal(trailingPunctuationTarget("/gallery"), null);
  assert.equal(trailingPunctuationTarget("/no-such-page."), null);
  assert.equal(trailingPunctuationTarget("/404."), null);
  assert.equal(trailingPunctuationTarget("/images/logo.png."), null);
  assert.equal(trailingPunctuationTarget("/"), null);
});
