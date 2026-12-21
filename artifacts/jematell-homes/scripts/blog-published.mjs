#!/usr/bin/env node
/**
 * Writes src/data/blogPublished.json: each /blog post's original publish time
 * (blog:<slug> -> ISO date-time with its offset), read from the archived copy
 * of the old site in clone-data/blogs/*.html (matched by its canonical against
 * the post's sourceUrl). The posts predate this repository, so git history
 * would give the import day, not the day the post went up.
 *
 *   node scripts/blog-published.mjs          write the file
 *   node scripts/blog-published.mjs --check  fail when the file is out of date
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(app, "../..");
const out = path.join(app, "src/data/blogPublished.json");

const blogs = JSON.parse(fs.readFileSync(path.join(root, "clone-data/extracted/blogs.json"), "utf8"));
// Same filter as blogSlugs() in src/lib/routeList.ts.
const isRealPost = (s) =>
  s !== "blog-articles" && !/[%+]/.test(s) && !/^(category_|tag_|author_)/i.test(s);

const archive = path.join(root, "clone-data/blogs");
const byCanonical = new Map();
for (const file of fs.readdirSync(archive)) {
  if (!file.endsWith(".html")) continue;
  const html = fs.readFileSync(path.join(archive, file), "utf8");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const published =
    html.match(/itemprop="datePublished" content="([^"]+)"/)?.[1] ??
    html.match(/"datePublished":"([^"]+)"/)?.[1];
  if (canonical && published) byCanonical.set(canonical.replace(/\/$/, ""), published);
}

/** 2023-12-21T13:08:19-0700 -> 2023-12-21T13:08:19-07:00 */
function iso(raw) {
  const m = raw.match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})([+-])(\d{2}):?(\d{2})$/);
  if (!m) throw new Error(`Unreadable datePublished: ${raw}`);
  return `${m[1]}${m[2]}${m[3]}:${m[4]}`;
}

const result = {};
const missing = [];
for (const slug of Object.keys(blogs).filter(isRealPost).sort()) {
  const raw = byCanonical.get(String(blogs[slug].sourceUrl ?? "").replace(/\/$/, ""));
  if (raw) result[`blog:${slug}`] = iso(raw);
  else missing.push(slug);
}

const text = JSON.stringify(result, null, 1) + "\n";
if (process.argv.includes("--check")) {
  const current = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : "";
  if (current !== text) {
    console.error("blogPublished.json is out of date: run node scripts/blog-published.mjs");
    process.exit(1);
  }
  console.log(`blogPublished.json up to date (${Object.keys(result).length} posts)`);
} else {
  fs.writeFileSync(out, text);
  console.log(`Wrote ${Object.keys(result).length} posts to ${path.relative(app, out)}`);
}
if (missing.length) console.log(`No archived publish time for: ${missing.join(", ")}`);
