/**
 * metadata.ts — maps the site's page-SEO model onto the Next Metadata API.
 * This replaces the render-time <Seo> sink from the Vite build: every page
 * (or its generateMetadata) calls pageMetadata() with the same fields the old
 * <Seo> component took, and Next emits the identical head tags statically.
 */
import type { Metadata } from "next";
import { siteConfig } from "../config/siteConfig";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, absoluteUrl } from "./siteMeta";
import { TITLE_PX, titleWidth } from "./titleWidth";
import titleWithoutName from "../data/titleWithoutName.json";

/**
 * Answer and reference pages whose search title gives its whole width to the
 * question when the name ending would push it past Google's cut (SEO program
 * rule 38: on FAQ, glossary, reference, blog and guide pages the name goes
 * when it does not fit whole; Google shows the site's name above the result
 * anyway). Listed page by page, so a page whose title is inside its four-week
 * cool-down or held as a trial's comparison keeps its ending until a later
 * change adds it here.
 */
const WITHOUT_NAME: ReadonlySet<string> = new Set(titleWithoutName.paths);

export interface PageSeo {
  title?: string;
  description?: string;
  /** Site-relative canonical path, e.g. "/faq/foo". Required — no pathname fallback in static metadata. */
  canonical: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

/**
 * The old formatTitle logic: brands every non-empty title, pins the bare brand
 * otherwise. A listed page (WITHOUT_NAME) drops the " - Jematell Homes" ending
 * only when the branded title would run past Google's ~600px cut.
 */
export function formatTitle(title?: string, canonical?: string): string {
  const brand = siteConfig.brand.name;
  const t = (title || "").trim();
  if (!t || t.toLowerCase() === brand.toLowerCase()) return brand;
  const branded = `${t} - ${brand}`;
  if (canonical && WITHOUT_NAME.has(canonical) && titleWidth(branded) > TITLE_PX) return t;
  return branded;
}

export function pageMetadata(p: PageSeo): Metadata {
  const brand = siteConfig.brand.name;
  const description = p.description || DEFAULT_DESCRIPTION;
  const canonical = absoluteUrl(p.canonical);
  const image = absoluteUrl(p.image || DEFAULT_OG_IMAGE);
  const fullTitle = formatTitle(p.title, p.canonical);
  // The root route needs its canonical/og:url emitted with the trailing slash
  // ("https://jematellhomes.com/", matching sitemap.xml),
  // but Next's metadata resolver normalizes "/" to the bare origin under
  // trailingSlash:false. So for "/" we omit both here and app/page.tsx renders
  // the <link rel="canonical"> and <meta property="og:url"> tags itself
  // (React hoists them into <head>).
  const isRoot = p.canonical === "/";
  return {
    // Absolute title, NOT the root layout's "%s - Jematell Homes" template:
    // Next does not apply a layout's title.template to a page in the same
    // segment, so the home page (app/page.tsx) would lose the brand suffix.
    // formatTitle() reproduces the template output on every route.
    title: { absolute: fullTitle },
    description,
    ...(isRoot ? {} : { alternates: { canonical } }),
    // Indexable pages let Google show a large image preview in Search and
    // Discover (RULES.md rule 36); noindex pages are left as they were.
    robots: p.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      title: fullTitle,
      description,
      type: p.type || "website",
      locale: "en_US",
      ...(isRoot ? {} : { url: canonical }),
      images: [image],
      siteName: brand,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
