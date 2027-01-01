import { SITE_URL } from "@/seo/siteMeta";
import { locations, locationHref } from "@/config/siteConfig";
import sitemap from "../sitemap";

export const dynamic = "force-static";

/**
 * sitemap-money.xml — the pages that bring leads: the home page, the service
 * pages, the Where We Build hub and every town page. They are all in
 * sitemap.xml too (an address may sit in more than one sitemap); this short
 * list exists so Search Console reports how many of them Google has indexed,
 * apart from the ~900 FAQ, glossary and reference pages, and so a resubmit
 * asks Google to reread these pages only.
 *
 * 2026-12-09 (Work item 10960): of these 23 pages Google had indexed 18;
 * /luxury-home-builder, /where-we-build/fountain-hills and
 * /where-we-build/rio-verde were never crawled and /rv-garages was crawled
 * and not indexed. Each entry keeps the lastmod sitemap.xml gives it, so the
 * two files never disagree. Listed in robots.txt beside sitemap.xml.
 */
const SERVICE_PATHS = [
  "/custom-homes",
  "/semi-custom-homes",
  "/spec-homes",
  "/build-on-your-lot",
  "/casitas-and-guest-houses",
  "/multigenerational-homes",
  "/design-build",
  "/rv-garages",
  "/add-an-rv-garage",
  "/luxury-home-builder",
  "/modern-custom-homes",
  "/teardown-and-rebuild",
  "/hillside-custom-homes",
];

const MONEY_PATHS = new Set<string>([
  "/",
  ...SERVICE_PATHS,
  "/where-we-build",
  ...locations.map((l) => locationHref(l.slug)),
]);

const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const dateOf = (d: string | Date) => (typeof d === "string" ? d : d.toISOString().slice(0, 10));

export function GET() {
  const entries = sitemap().filter((e) => {
    const path = e.url.slice(SITE_URL.length) || "/";
    return MONEY_PATHS.has(path);
  });
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map(
        (e) =>
          `  <url><loc>${escapeXml(e.url)}</loc>` +
          (e.lastModified ? `<lastmod>${dateOf(e.lastModified)}</lastmod>` : "") +
          `</url>`,
      )
      .join("\n") +
    `\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
