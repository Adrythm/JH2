import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, type PageData } from "@/data/pages";
import { GALLERY_BY_SLUG } from "@/data/galleryProjects";
import { CRIST_HERO_JPG, cristImages } from "@/data/crist";
import { gallerySlugs } from "@/lib/routeList";
import { pageMetadata } from "@/seo/metadata";
import { breadcrumbJsonLd, imageGalleryJsonLd } from "@/seo/jsonldBuilders";
import { JsonLd } from "@/seo/JsonLd";
import GalleryDetail from "@/views/GalleryDetail";

export const dynamicParams = false;

function heroImage(slug: string, data: PageData) {
  return slug === "cozy-comfort" ? "/images/cozy-comfort-hero.jpg" : data.ogImage;
}

export function generateStaticParams() {
  return gallerySlugs().map((slug) => ({ slug }));
}

/** The old page's title logic: project title from the gallery list, falling back to the scraped page title without the brand suffix. */
function displayTitle(slug: string, data: PageData): string {
  const rawTitle = data.title.replace(/\s*[—–-]\s*Jematell Homes\s*$/i, "").trim();
  return GALLERY_BY_SLUG[slug]?.title ?? rawTitle;
}

/**
 * Each photo's phone-sized copies: the 768w and 1280w WebP siblings of its
 * file, read from public/ at build time, as the /gallery cards do. The grid is
 * one to three columns wide, so 1280w covers a phone at 3x and a computer; the
 * originals (most 2,500px and wider, 0.4 to 1MB each) stay for the lightbox.
 * A photo without both copies keeps its plain source.
 */
function photoLadders(srcs: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const src of srcs) {
    const m = /^(\/images\/.+)\.(webp|jpe?g|png)$/i.exec(src);
    if (!m) continue;
    if (![768, 1280].every((w) => existsSync(join(process.cwd(), "public", `${m[1]}-${w}.webp`)))) continue;
    out[src] = `${m[1]}-768.webp 768w, ${m[1]}-1280.webp 1280w`;
  }
  return out;
}

/** Skinner Custom's description, shared by its metadata and its gallery block. */
const SKINNER_DESCRIPTION =
  "A 2026 custom home in Rio Verde, AZ — captured in 56 professional photographs showing every detail of this signature Jematell Homes build.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = `/gallery/${slug}`;
  if (slug === "skinner-custom") {
    return pageMetadata({
      title: "Skinner Custom",
      description: SKINNER_DESCRIPTION,
      canonical: path,
      image: CRIST_HERO_JPG,
    });
  }
  const data = pages[`gallery_${slug}`];
  if (!data) return {};
  const title = displayTitle(slug, data);
  return pageMetadata({
    title: data.seoTitle ?? title,
    description: data.seoDescription || data.description || `${title}: a custom home built by Jematell Homes in Arizona.`,
    canonical: path,
    image: heroImage(slug, data),
  });
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = `/gallery/${slug}`;

  if (slug === "skinner-custom") {
    return (
      <>
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Gallery", url: "/gallery" },
            { name: "Skinner Custom", url: path },
          ])}
        />
        {/* No town: the page and the gallery list disagree on it (item 933). */}
        <JsonLd
          data={imageGalleryJsonLd({
            name: "Skinner Custom",
            description: SKINNER_DESCRIPTION,
            url: path,
            images: cristImages().map((img) => img.jpg),
          })}
        />
        <GalleryDetail slug="skinner-custom" ladders={photoLadders(cristImages().map((img) => img.jpg))} />
      </>
    );
  }

  const data = pages[`gallery_${slug}`];
  if (!data) notFound();

  const title = displayTitle(slug, data);
  const images = data.blocks
    .filter((b) => b.type === "img" && b.src)
    .map((b) => ({ src: b.src!, alt: b.alt }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
          { name: title, url: path },
        ])}
      />
      <JsonLd
        data={imageGalleryJsonLd({
          name: title,
          description: data.seoDescription || data.description || undefined,
          url: path,
          images: images.map((img) => img.src),
          town: GALLERY_BY_SLUG[slug]?.location,
        })}
      />
      <GalleryDetail slug={slug} title={title} ogImage={heroImage(slug, data)} images={images} about={data.about} ladders={photoLadders(images.map((img) => img.src))} />
    </>
  );
}
