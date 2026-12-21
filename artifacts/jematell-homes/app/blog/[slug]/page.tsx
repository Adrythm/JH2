import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogs } from "@/data/blogs";
import faqCrossLinks from "@/data/faqCrossLinks.json";
import { blogSlugs } from "@/lib/routeList";
import { pageMetadata } from "@/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/seo/jsonldBuilders";
import { JsonLd } from "@/seo/JsonLd";
import { contentLastmod } from "@/seo/contentDates";
import { BlogPostBody } from "@/views/BlogPostBody";
import { preload } from "react-dom";
import cdnImageLadders from "@/data/cdnImageLadders.json";
import blogPublished from "@/data/blogPublished.json";
import heldBack from "@/data/heldBack.json";
import blogImageLadders from "@/data/blogImageLadders.json";

export const dynamicParams = false;

type Callout = { href: string; kicker: string; title: string; body: string; cta: string };

/**
 * Posts that carry a service's search ranking link up to the service page.
 * The BYOL post ranks 7.9 for "build on your lot arizona" while the service
 * page had 8 impressions; the casita posts held the "guest house builder
 * scottsdale" queries before the casita page existed. The posts keep their
 * content; this adds the way through to the page that converts.
 */
const SERVICE_CALLOUTS: Record<string, Callout> = {
  "building-on-your-own-lot-arizona": {
    href: "/build-on-your-lot",
    kicker: "Build on your lot",
    title: "Ready to build on land you own?",
    body: "Jematell Homes handles site evaluation, permits, budget and financing on private lots across the Phoenix metro and Pinal County. The service page gathers every land, water, permit and financing answer in one place.",
    cta: "See how we build on your lot",
  },
  "guest-house-amp-adu-essentials-building-casitas-in-phoenix-under-new-laws": {
    href: "/casitas-and-guest-houses",
    kicker: "Casitas and guest houses",
    title: "Planning a casita or guest house?",
    body: "What each city allows in 2026, what it costs, and how Jematell Homes builds them, with the rules for Scottsdale, Phoenix, Mesa and the small towns side by side.",
    cta: "See our casita and guest house page",
  },
  "modern-casita-and-guest-house-design-trends": {
    href: "/casitas-and-guest-houses",
    kicker: "Casitas and guest houses",
    title: "Planning a casita or guest house?",
    body: "What each city allows in 2026, what it costs, and how Jematell Homes builds them, with the rules for Scottsdale, Phoenix, Mesa and the small towns side by side.",
    cta: "See our casita and guest house page",
  },
  "designing-a-custom-rv-garage": {
    href: "/rv-garages",
    kicker: "RV garages",
    title: "Building an RV garage?",
    body: "Door heights by RV class, slab and hookup numbers, 2026 cost and the zoning height cap, plus the RV garage home we built in Rio Verde.",
    cta: "See our RV garage page",
  },
  "why-adding-an-rv-garage-is-a-smart-investment-for-your-arizona-home": {
    href: "/rv-garages",
    kicker: "RV garages",
    title: "Building an RV garage?",
    body: "Door heights by RV class, slab and hookup numbers, 2026 cost and the zoning height cap, plus the RV garage home we built in Rio Verde.",
    cta: "See our RV garage page",
  },
};

/**
 * Every other post gets a topic-matched way through to the page that
 * converts. Until 2026-10 the other 41 posts had no link out of their body
 * at all (the scraped text mentions "our Custom Homes page" as plain words),
 * so a reader who finished an article had nowhere to go but the footer.
 * First matching rule wins; the copy says only what the business does.
 */
const TOPIC_CALLOUTS: { test: RegExp; callout: Callout }[] = [
  {
    test: /(^|-)mesa(-|$)/,
    callout: {
      href: "/where-we-build/mesa",
      kicker: "Mesa",
      title: "Building in Mesa?",
      body: "How we build custom homes in Mesa, and the city rules that shape a build there, from RS zoning and the 2024 codes to the permit, the inspections and the water and sewer capacity fees.",
      cta: "See our Mesa page",
    },
  },
  {
    test: /rio-verde/,
    callout: {
      href: "/where-we-build/rio-verde",
      kicker: "Rio Verde",
      title: "Building in Rio Verde?",
      body: "See the homes we have built in Rio Verde and the local rules that shape a build there, from county permits and inspections to the lot, water and septic questions to settle before design starts.",
      cta: "See our Rio Verde page",
    },
  },
  {
    test: /spec-home/,
    callout: {
      href: "/spec-homes",
      kicker: "Spec homes",
      title: "Looking at a spec home?",
      body: "See the spec homes Jematell Homes builds in the Phoenix area, with their floor plans, and how a spec home compares with a custom build on your own lot.",
      cta: "See our spec homes",
    },
  },
  {
    test: /financ/,
    callout: {
      href: "/financing",
      kicker: "Financing",
      title: "Planning to finance a new build?",
      body: "How construction financing works when you build with Jematell Homes, and the draw schedule you get at the start, so you know when each payment comes due.",
      cta: "See how financing works with us",
    },
  },
  {
    test: /floor-plan/,
    callout: {
      href: "/floor-plans",
      kicker: "Floor plans",
      title: "Starting from a plan?",
      body: "Browse our in-house floor plans. On our own plans we can quote a flat-rate build cost up front, and any plan can be changed to fit your lot.",
      cta: "Browse our floor plans",
    },
  },
  {
    test: /(^|-)(lot|land|outside-the-city)(-|$)/,
    callout: {
      href: "/build-on-your-lot",
      kicker: "Build on your lot",
      title: "Own a lot, or looking for one?",
      body: "Jematell Homes builds on private lots across the Phoenix metro and Pinal County, and the licensed real estate agents on our staff can help you find the right one.",
      cta: "See how we build on your lot",
    },
  },
  {
    test: /budget|allowance/,
    callout: {
      href: "/custom-homes",
      kicker: "Custom homes",
      title: "Working out a budget for your build?",
      body: "On our cost-plus builds you get an itemized cost estimate before we break ground and see the actual subcontractor bids, so you know what every part of your home costs.",
      cta: "See how we price and run a build",
    },
  },
];

const DEFAULT_CALLOUT: Callout = {
  href: "/custom-homes",
  kicker: "Custom homes",
  title: "Planning a custom home?",
  body: "Jematell Homes is a family-owned custom home builder for Scottsdale and the Phoenix metro: itemized estimates with the actual subcontractor bids on cost-plus builds, a written update every week of construction, and Arizona ROC license 339367.",
  cta: "See how we build custom homes",
};

function calloutFor(slug: string): Callout {
  return SERVICE_CALLOUTS[slug] ?? TOPIC_CALLOUTS.find((t) => t.test.test(slug))?.callout ?? DEFAULT_CALLOUT;
}

/** Same real-post filter the old prerender used (blogSlugs wraps it). */
export function generateStaticParams() {
  return blogSlugs().map((slug) => ({ slug }));
}

function cleanTitle(t: string) {
  return t.replace(/\s*[—–-]\s*Jematell Homes\s*$/i, "").trim();
}

function headingKey(t: string) {
  return cleanTitle(t).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
}

/**
 * Every post's own headline, as its title and as the scraped h1 block. The
 * scrape caught the old site's previous and next post links as one or two
 * empty headings at the end of 47 posts, so those posts showed other posts'
 * headlines as h2 sections with nothing under them.
 */
const POST_HEADLINES = new Set(
  Object.values(blogs).flatMap((p) => [
    headingKey(p.title),
    ...(p.blocks[0]?.type === "h1" && p.blocks[0].text ? [headingKey(p.blocks[0].text)] : []),
  ]),
);

/**
 * The body as a reader should see it: the hero image is shown above, the h1
 * block is dropped when it only repeats the page's headline, and trailing
 * headings that name another post (with nothing after them) are dropped.
 */
function bodyFor(data: (typeof blogs)[string], title: string, heroImg: string) {
  const blocks = data.blocks.filter((b) => !(b.type === "img" && b.src === heroImg));
  let end = blocks.length;
  while (
    end > 0 &&
    ["h2", "h3"].includes(blocks[end - 1].type) &&
    POST_HEADLINES.has(headingKey(blocks[end - 1].text ?? ""))
  ) {
    end--;
  }
  const start =
    blocks[0]?.type === "h1" && headingKey(blocks[0].text ?? "") === headingKey(title) ? 1 : 0;
  return blocks.slice(start, end);
}

const LADDERS = { ...cdnImageLadders, ...blogImageLadders } as Record<
  string,
  { widths: number[]; width: number; height: number }
>;

/**
 * The post's hero is its largest paint. Each one is a single 400KB to 1.7MB
 * webp, and since JH2 #208 every one has 768w and 1280w copies listed in
 * blogImageLadders.json, so a phone takes a rung instead of the original. The
 * original stays the top rung and the fallback; the preload matches the srcset
 * so the browser fetches one file, early.
 */
function PostHero({ src }: { src: string }) {
  const ladder = LADDERS[src];
  if (!ladder || !src.endsWith(".webp")) {
    return <img src={src} alt="" className="page-hero-bg" />;
  }
  const base = src.slice(0, -".webp".length);
  const srcSet =
    ladder.widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ") + `, ${src} ${ladder.width}w`;
  preload(src, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: srcSet,
    imageSizes: "100vw",
    type: "image/webp",
  });
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes="100vw"
      alt=""
      className="page-hero-bg"
      fetchPriority="high"
      width={ladder.width}
      height={ladder.height}
    />
  );
}

function heroImage(data: (typeof blogs)[string]): string {
  return (
    data.ogImage ||
    data.blocks.find((b) => b.type === "img" && b.src)?.src ||
    ""
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = blogs[slug];
  if (!data) return {};
  const title = cleanTitle(data.title);
  const heroImg = heroImage(data);
  return pageMetadata({
    title: data.seoTitle ?? title,
    description:
      data.seoDescription || data.description || `${title}: notes from the Jematell Homes journal.`,
    canonical: `/blog/${slug}`,
    image: heroImg,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = blogs[slug];
  if (!data) notFound();

  const keys = blogSlugs();
  const idx = keys.indexOf(slug);
  const siblings = {
    prev: idx > 0 ? keys[idx - 1] : null,
    next: idx >= 0 && idx < keys.length - 1 ? keys[idx + 1] : null,
  };

  const relatedFaqs = faqCrossLinks.filter((f) => f.pillarBlogSlug === slug);
  const callout = calloutFor(slug);

  const title = cleanTitle(data.title);
  const heroImg = heroImage(data);
  const bodyBlocks = bodyFor(data, title, heroImg);

  const path = `/blog/${slug}`;
  // The post's original publish time on the old site (scripts/blog-published.mjs).
  // A post the SEO trials hold back as a comparison keeps its markup as it is
  // until the day in heldBack.json; then the entry comes out.
  const published = (heldBack as Record<string, string>)[`blog:${slug}`]
    ? undefined
    : (blogPublished as Record<string, string>)[`blog:${slug}`];

  return (
    <main className="page blog-post">
      <JsonLd
        data={[
          articleJsonLd({ title, description: data.description, url: path, image: heroImg, datePublished: published, dateModified: contentLastmod(`blog:${slug}`) }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: title, url: path },
          ]),
        ]}
      />
      <section className="blog-post-hero">
        {heroImg ? <PostHero src={heroImg} /> : null}
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <Link href="/blog" className="gallery-back" data-testid="blog-back">
            <ArrowLeft size={16} /> All Articles
          </Link>
          <h1 className="blog-post-title hero-title">{title}</h1>
          {data.description ? (
            <p className="page-hero-sub">{data.description}</p>
          ) : null}
        </div>
      </section>

      <section className="section-pad blog-post-body" style={{ background: "var(--color-bg)" }}>
        <div className="container container-narrow">
          <BlogPostBody blocks={bodyBlocks} />
        </div>
      </section>

      {callout ? (
        <section className="section-pad post-service" style={{ background: "var(--color-bg)", paddingTop: 0 }} data-testid="post-service-callout">
          <div className="container container-narrow">
            <Link href={callout.href} className="lib-card" data-testid={`post-service-${slug}`}>
              <span className="lib-card-count">{callout.kicker}</span>
              <h2 className="lib-card-title">{callout.title}</h2>
              <p className="lib-card-desc">{callout.body}</p>
              <span className="lib-card-more">
                {callout.cta} <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </section>
      ) : null}

      {relatedFaqs.length > 0 ? (
        <section className="section-pad post-faqs" style={{ background: "var(--color-cream, #ece9e2)" }}>
          <div className="container container-narrow">
            <h2 className="post-h2">Related questions</h2>
            <ul className="post-faq-list" data-testid="post-related-faqs">
              {relatedFaqs.map((f) => (
                <li key={f.slug}>
                  <a href={"href" in f ? f.href : `/faq/${f.slug}`} data-testid={`post-faq-${f.slug}`}>
                    {f.question.replace(/^\[PLACEHOLDER\]\s*/, "")}
                    <ArrowRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
            <a href="/faq" className="post-faq-all" data-testid="post-faq-all">
              See all FAQs <ArrowRight size={14} />
            </a>
          </div>
        </section>
      ) : null}

      <section className="post-nav-strip">
        <div className="container">
          <div className="post-nav-grid">
            {siblings.prev ? (
              <Link href={`/blog/${siblings.prev}`} className="post-nav-link" data-testid="post-prev">
                <span><ArrowLeft size={14} /> Previous</span>
                <strong>{cleanTitle(blogs[siblings.prev]?.title || "")}</strong>
              </Link>
            ) : <span />}
            {siblings.next ? (
              <Link href={`/blog/${siblings.next}`} className="post-nav-link right" data-testid="post-next">
                <span>Next <ArrowRight size={14} /></span>
                <strong>{cleanTitle(blogs[siblings.next]?.title || "")}</strong>
              </Link>
            ) : <span />}
          </div>
        </div>
      </section>
    </main>
  );
}
