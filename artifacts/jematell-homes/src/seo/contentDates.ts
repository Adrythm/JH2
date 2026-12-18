import lastmodJson from "@/data/lastmod.json";
import publishedJson from "@/data/published.json";

/**
 * When each source's own content last changed, as scripts/lastmod.mjs reads it
 * from git history (never the build time). The sitemap's lastmod and a page's
 * JSON-LD dateModified both come from here, so the two always agree.
 * Keys: faq:<slug>, blog:<slug>, glossary:<slug>, guide:<slug>,
 * reference:<module>/<slug>, page:<key>, file:<path>.
 */
export const CONTENT_LASTMOD = lastmodJson as Record<string, string>;

/** The ISO day a source last changed, or undefined when it is not known. */
export function contentLastmod(key: string): string | undefined {
  return CONTENT_LASTMOD[key];
}

const PUBLISHED = publishedJson as Record<string, string>;

/** The ISO day an FAQ answer first appeared on main (faq:<slug>), or undefined. */
export function contentPublished(key: string): string | undefined {
  return PUBLISHED[key];
}
