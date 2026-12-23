import { ResponsiveImage } from "@/components/ResponsiveImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/seo/metadata";
import { contentPageMeta, contentPageJsonLd } from "@/lib/contentPageMeta";
import { JsonLd } from "@/seo/JsonLd";
import { SpecHomesMap } from "@/views/SpecHomesMap";
import { SpecHomesHub } from "@/views/SpecHomesHub";
import { CTA } from "@/cta";

export const metadata = pageMetadata(contentPageMeta({ pageKey: "spechomes" }));

// Every lot we're building on N. Roland Dr (one map pin each), north to south.
const LOTS: { plan: "1849" | "1644"; address: string; lat: number; lon: number; status: "Available Now" | "Coming Soon" | "Sold" }[] = [
  { plan: "1849", address: "7948 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.952139, lon: -111.685667, status: "Available Now" },
  { plan: "1644", address: "7924 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.952000, lon: -111.685639, status: "Available Now" },
  { plan: "1644", address: "7616 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.950250, lon: -111.685806, status: "Sold" },
  { plan: "1849", address: "7654 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.950056, lon: -111.685806, status: "Coming Soon" },
  { plan: "1644", address: "7686 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.949694, lon: -111.685833, status: "Coming Soon" },
  { plan: "1849", address: "7718 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.949361, lon: -111.685889, status: "Coming Soon" },
  { plan: "1644", address: "7744 N. Roland Dr, Casa Grande, AZ 85194", lat: 32.949111, lon: -111.685972, status: "Coming Soon" },
];

// Rio Verde Foothills spec homes currently under construction.
const RIO_VERDE_LOTS: { plan: "1849" | "1644"; address: string; lat: number; lon: number }[] = [
  { plan: "1849", address: "16124 E. Dixileta Dr, Scottsdale, AZ 85262", lat: 33.756132, lon: -111.731126 },
];

// The two plan types being built (one card each, with a coming-soon count).
const PLANS: { id: "1849" | "1644"; href: string; img: string; specs: string[] }[] = [
  { id: "1849", href: "/floor-plans/1849", img: "/images/1849-rendering-v2.png", specs: ["1,849 Sq Ft", "3 Bedrooms", "2 Bathrooms", "2-Car Garage"] },
  { id: "1644", href: "/floor-plans/1644", img: "/images/plans/1644-rendering.png", specs: ["1,644 Sq Ft", "3 Bedrooms", "2 Bathrooms", "2-Car Garage"] },
];

/**
 * Both renderings ship as 768 and 1280 px WebP beside the 2.6 MB PNG (as on
 * /floor-plans), so the cards load those and never the PNG.
 */
function planWebp(png: string): { src: string; srcSet: string; sizes: string } {
  const base = png.replace(/\.png$/, "");
  return {
    src: `${base}-1280.webp`,
    srcSet: `${base}-768.webp 768w, ${base}-1280.webp 1280w`,
    sizes: "(max-width: 768px) 100vw, 50vw",
  };
}

export default function SpecHomes() {
  const jsonLd = contentPageJsonLd({ pageKey: "spechomes" });
  return (
    <>
      {jsonLd.length ? <JsonLd data={jsonLd} /> : null}
      <main className="page" data-testid="page-spec-homes">
        {/* Hero — kept as-is */}
        <section className="page-hero" data-testid="page-hero" style={{ alignItems: "center", minHeight: "65vh" }}>
          <ResponsiveImage name="spec-homes-hero" alt="" className="page-hero-bg" widths={[768, 1280]} sizes="100vw" width={1672} height={941} priority />
          <div
            className="page-hero-overlay"
            style={{ background: "linear-gradient(180deg, rgba(10,12,14,0.25) 0%, rgba(10,12,14,0.45) 100%)" }}
          />
          <div className="container page-hero-content" style={{ textAlign: "center", maxWidth: "100%" }}>
            <h1 className="page-hero-title hero-title" style={{ textTransform: "uppercase" }}>Spec Homes</h1>
          </div>
        </section>

        {/* Intro: reworked copy + kitchen photo */}
        <section className="section-pad">
          <div className="container">
            <div className="spec-intro-grid">
              <div className="spec-intro-copy" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <h2 className="heading-lg" style={{ textTransform: "uppercase", fontSize: "clamp(26px, 5.5vw, 44px)" }}>High quality, stylish homes at affordable pricing</h2>
                <p>
                  A spec house is a new home a builder plans, pays for and builds before it has a buyer, then sells move-in ready.
                  Ours are built on our own floor plans, for buyers who want a new home without the full design process.
                  Right now they are going up in the Phoenix area on N. Roland Drive in Casa Grande, in Pinal County south of the metro,
                  and on E. Dixileta Drive in the Rio Verde Foothills northeast of Scottsdale.
                </p>
                <p>
                  Our homes are designed with current trends in mind, and we never choose a price tag over quality.
                  Experience the satisfaction of owning a thoughtfully designed and impeccably constructed spec home,
                  built by a team that treats every detail like it matters. Contact us today to learn more about our
                  available spec homes.
                </p>
                <Link href="/contact" className="btn btn-primary" data-testid="spec-intro-cta" style={{ alignSelf: "flex-start" }}>
                  Contact Us
                </Link>
              </div>
              <div className="spec-intro-media" style={{ overflow: "hidden", borderRadius: 4 }}>
                <img
                  src="/images/spec-homes-kitchen-1280.webp"
                  srcSet="/images/spec-homes-kitchen-768.webp 768w, /images/spec-homes-kitchen-1280.webp 1280w, /images/spec-homes-kitchen.jpg 1800w"
                  sizes="(max-width: 860px) 100vw, 50vw"
                  width={1800}
                  height={1350}
                  alt="Kitchen in a Jematell Homes spec home with a quartz waterfall island, subway-tile backsplash, and stainless appliances"
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Homes coming soon: interactive map + cards */}
        <section className="section-pad alt-bg" data-testid="spec-coming-soon" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
          <div className="container">
            <div className="page-section-head centered">
              <span className="eyebrow">Available Now &amp; Coming Soon</span>
              <h2 className="heading-lg" style={{ textTransform: "uppercase", fontSize: "clamp(26px, 3.2vw, 44px)" }}>New spec homes in Casa Grande</h2>
              <p className="spec-coming-intro">
                Two spec homes are available now on N. Roland Drive in <Link href="/where-we-build/casa-grande">Casa Grande</Link>, with four more coming soon. Explore the locations on
                the map, then see the two plans below.
              </p>
            </div>

            <SpecHomesMap
              homes={LOTS.map((l) => ({
                lat: l.lat,
                lon: l.lon,
                plan: `The ${l.plan} Plan`,
                address: l.address,
                status: l.status,
                href: `/floor-plans/${l.plan}`,
              }))}
            />

            <div className="spec-homes-cards">
              {PLANS.map((p) => {
                const lotsForPlan = LOTS.filter((l) => l.plan === p.id);
                const available = lotsForPlan.filter((l) => l.status === "Available Now");
                const comingSoonCount = lotsForPlan.filter((l) => l.status === "Coming Soon").length;
                const soldCount = lotsForPlan.filter((l) => l.status === "Sold").length;
                const statusLabel = [
                  available.length ? `${available.length} Available Now` : null,
                  comingSoonCount ? `${comingSoonCount} Coming Soon` : null,
                  soldCount ? `${soldCount} Sold` : null,
                ]
                  .filter(Boolean)
                  .join(" · ");
                return (
                  <article className="page-tier-card" key={p.id} data-testid={`spec-card-${p.id}`}>
                    <Link href={p.href} className="page-tier-media fp-exclusive-media">
                      <img {...planWebp(p.img)} alt={`Rendered exterior of the ${p.id} Plan by Jematell Homes`} loading="lazy" width={1536} height={1024} />
                    </Link>
                    <div className="page-tier-body">
                      <span className="eyebrow" style={{ color: "var(--color-warm)" }}>
                        {statusLabel}
                      </span>
                      <h3 className="page-tier-title">The {p.id} Plan</h3>
                      <p className="spec-card-address">
                        {available.length
                          ? `Available now: ${available.map((l) => l.address).join("; ")}`
                          : "On N. Roland Dr, Casa Grande, AZ 85194"}
                      </p>
                      <ul className="fp-exclusive-specs" aria-label="Plan specifications">
                        {p.specs.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                      <Link href={p.href} className="page-tier-link" data-testid={`spec-card-${p.id}-cta`}>
                        View Plan &amp; Elevations <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <div style={{ textAlign: "center", marginTop: "clamp(32px, 4vw, 48px)" }}>
              <Link href="/contact" className="btn btn-primary" data-testid="spec-coming-soon-cta">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Rio Verde spec homes: interactive map + cards */}
        <section className="section-pad" data-testid="spec-rio-verde" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
          <div className="container">
            <div className="page-section-head centered">
              <span className="eyebrow">Under Construction</span>
              <h2 className="heading-lg" style={{ textTransform: "uppercase", fontSize: "clamp(26px, 3.2vw, 44px)" }}>New spec homes in Rio Verde</h2>
              <p className="spec-coming-intro">
                A new spec home is currently under construction on E. Dixileta Drive in <Link href="/where-we-build/rio-verde">Rio Verde</Link>. Explore the location on
                the map, then view the floor plan below.
              </p>
            </div>

            <SpecHomesMap
              homes={RIO_VERDE_LOTS.map((l) => ({
                lat: l.lat,
                lon: l.lon,
                plan: `The ${l.plan} Plan`,
                address: l.address,
                status: "Under Construction",
                href: `/floor-plans/${l.plan}`,
              }))}
              ariaLabel="Map of Jematell Homes spec home under construction in Rio Verde, Arizona"
              testId="spec-homes-map-rio-verde"
            />

            {(() => {
              const rioVerdePlans = PLANS.filter((p) => RIO_VERDE_LOTS.some((l) => l.plan === p.id));
              return (
                <div className={rioVerdePlans.length === 1 ? "spec-homes-cards single" : "spec-homes-cards"}>
                  {rioVerdePlans.map((p) => {
                    const lotsForPlan = RIO_VERDE_LOTS.filter((l) => l.plan === p.id);
                    const count = lotsForPlan.length;
                    return (
                      <article className="page-tier-card" key={p.id} data-testid={`spec-rio-verde-card-${p.id}`}>
                        <Link href={p.href} className="page-tier-media fp-exclusive-media">
                          <img {...planWebp(p.img)} alt={`Rendered exterior of the ${p.id} Plan by Jematell Homes`} loading="lazy" width={1536} height={1024} />
                        </Link>
                        <div className="page-tier-body">
                          <span className="eyebrow" style={{ color: "var(--color-warm)" }}>
                            {count} {count === 1 ? "Home" : "Homes"} Under Construction
                          </span>
                          <h3 className="page-tier-title">The {p.id} Plan</h3>
                          <p className="spec-card-address">
                            {count === 1 ? lotsForPlan[0].address : "On E. Dixileta Dr, Scottsdale, AZ 85262"}
                          </p>
                          <ul className="fp-exclusive-specs" aria-label="Plan specifications">
                            {p.specs.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                          <Link href={p.href} className="page-tier-link" data-testid={`spec-rio-verde-card-${p.id}-cta`}>
                            View Plan &amp; Elevations <ArrowRight size={14} />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              );
            })()}
            <div style={{ textAlign: "center", marginTop: "clamp(32px, 4vw, 48px)" }}>
              <Link href="/contact" className="btn btn-primary" data-testid="spec-rio-verde-cta">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        <SpecHomesHub />

        <CTA
          eyebrow="Spec Homes"
          title="Buy a Spec Home"
          body="Skip the months of design decisions without compromising on quality. Tell us what you're looking for, and we'll share current availability and schedule a walkthrough."
          buttonLabel="Inquire About a Spec Home"
        />
      </main>
    </>
  );
}
