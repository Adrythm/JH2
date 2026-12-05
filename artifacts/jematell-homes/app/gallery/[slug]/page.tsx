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
        <GalleryDetail slug="skinner-custom" />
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
      <GalleryDetail slug={slug} title={title} ogImage={heroImage(slug, data)} images={images} about={data.about} />
    </>
  );
}
