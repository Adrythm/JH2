"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { m, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { CTA } from "../cta";
import { PlanHeroPicture } from "../components/PlanHeroPicture";
import { planSrcSet, DRAWING_SIZES, CAROUSEL_SIZES } from "../lib/planImageLadders";

const FADE_IN = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 } as const,
  transition: { duration: 0.5 },
};

const DRAWINGS = [
  { label: "Floor Plan", src: "/images/plans/1604-1.png", alt: "1604 floor plan layout — 3 bed, 2 bath, 2-car garage" },
  { label: "Elevations", src: "/images/plans/1604-2.png", alt: "1604 floor plan — all four exterior elevations" },
];

// Gallery images self-hosted from public/images/cdn (was Squarespace CDN).
const GALLERY_IMGS = [
  { src: "/images/cdn/20a67096-ea0b-4af9-b596-1df9d45d4795__Front.webp", alt: "AZ City Custom 1604 — front exterior" },
  { src: "/images/cdn/ec060b6d-06b4-418d-84fb-cc6d7f213ca5__Kitchen.webp", alt: "AZ City Custom 1604 — kitchen" },
  { src: "/images/cdn/edea42f1-e4f4-4a7b-83b2-d8e2b93b1ce9__Kitchen-2.webp", alt: "AZ City Custom 1604 — kitchen detail" },
  { src: "/images/cdn/1b2295b7-888c-4c97-a0fd-bb21e0e0e161__Kitchen-Great-Room.webp", alt: "AZ City Custom 1604 — kitchen and great room" },
  { src: "/images/cdn/4b8a57da-1f14-4b22-a2d7-92e033a773c6__Kitchen-Great-Room-2.webp", alt: "AZ City Custom 1604 — great room" },
  { src: "/images/cdn/ee1b360e-5afb-40b4-88f8-eba823705a2d__Master-Bathroom.webp", alt: "AZ City Custom 1604 — master bathroom" },
  { src: "/images/cdn/3265e675-3b55-4dd2-8d75-75f89a29d9fc__Master-Bathroom-Tub.webp", alt: "AZ City Custom 1604 — master bathroom tub" },
  { src: "/images/cdn/3743ae3a-e297-49df-ad35-c24c29e4c58a__Master-Bathroom-Shower.webp", alt: "AZ City Custom 1604 — master bathroom shower" },
  { src: "/images/cdn/7024afbd-09a3-4243-945c-21d79e54cedf__Bath-2-2.webp", alt: "AZ City Custom 1604 — second bathroom" },
  { src: "/images/cdn/9bb6f08a-52f4-4b02-aeed-4061d5625f13__Bath-2.webp", alt: "AZ City Custom 1604 — second bathroom vanity" },
  { src: "/images/cdn/6eede665-a8ed-4408-b5e6-154cc8136ded__Bed-2.webp", alt: "AZ City Custom 1604 — bedroom two" },
  { src: "/images/cdn/97a824ee-108d-4b76-a11d-492442d0fdf2__Bed-3.webp", alt: "AZ City Custom 1604 — bedroom three" },
];

export default function FloorPlan1604() {
  const [lightbox, setLightbox]     = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const prev = useCallback(() =>
    setSlideIndex((i) => (i - 1 + GALLERY_IMGS.length) % GALLERY_IMGS.length), []);
  const next = useCallback(() =>
    setSlideIndex((i) => (i + 1) % GALLERY_IMGS.length), []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeLightbox(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, closeLightbox]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="page" data-testid="page-floor-plan-1604">
        <section className="gallery-detail-hero">
          <PlanHeroPicture
            src="/images/plans/1604-rendering.png"
            alt="Rendered exterior elevation of the 1604 sq ft Jematell Homes floor plan"
          />
          <div className="page-hero-overlay" style={{ background: "linear-gradient(to top, rgba(22,22,22,0.72) 0%, rgba(22,22,22,0.2) 60%, transparent 100%)" }} />
          <div className="container page-hero-content gallery-detail-hero-content">
            <h1 className="page-hero-title hero-title">1604 Floor Plan</h1>
          </div>
        </section>

        <div className="fp1849-breadcrumb">
          <div className="container">
            <Link href="/floor-plans" className="fp1849-back" data-testid="fp1604-back">
              <ArrowLeft size={14} /> Floor Plans
            </Link>
          </div>
        </div>

        <div className="fp1849-stats">
          <div className="container">
            <div className="fp1849-stats-inner">
              <div className="fp1849-stat">
                <span className="fp1849-stat-value">1,604</span>
                <span className="fp1849-stat-label">Sq Ft</span>
              </div>
              <div className="fp1849-stat-divider" />
              <div className="fp1849-stat">
                <span className="fp1849-stat-value">3</span>
                <span className="fp1849-stat-label">Bedrooms</span>
              </div>
              <div className="fp1849-stat-divider" />
              <div className="fp1849-stat">
                <span className="fp1849-stat-value">2</span>
                <span className="fp1849-stat-label">Bathrooms</span>
              </div>
              <div className="fp1849-stat-divider" />
              <div className="fp1849-stat">
                <span className="fp1849-stat-value">2-Car</span>
                <span className="fp1849-stat-label">Garage</span>
              </div>
            </div>
          </div>
        </div>

        <section className="section-pad fp1849-plan-section" style={{ paddingTop: "clamp(24px, 3vw, 40px)" }}>
          <div className="container">
            <m.div className="page-section-head centered" {...FADE_IN}>
              <h2 className="heading-lg" style={{ textTransform: "uppercase" }}>Floor Plan &amp; Elevations</h2>
            </m.div>
            <m.p className="fp1849-plan-desc" {...FADE_IN}>
              This thoughtfully designed single-level home offers a comfortable and functional layout centered around an open-concept great room, dining area, and island kitchen. Two secondary bedrooms and a full bathroom are positioned along one side of the home, while the private owner's suite is tucked away at the rear and features a spacious bathroom and walk-in closet. A dedicated laundry room, convenient drop zone, covered front porch, two-car garage, and covered rear patio complete the home with practical spaces for everyday living and entertaining.
            </m.p>
            <div className="fp1849-drawings-grid">
              {DRAWINGS.map((d, i) => (
                <m.figure
                  key={d.label}
                  className="fp1849-drawing-figure fp1849-drawing-clickable"
                  {...FADE_IN}
                  onClick={() => setLightbox(i)}
                  data-testid={`fp1604-drawing-${i}`}
                >
                  <span className="fp1849-drawing-label">
                    {d.label}
                    <span className="fp1849-zoom-hint" aria-hidden="true"><ZoomIn size={13} /> Enlarge</span>
                  </span>
                  <img src={d.src} srcSet={planSrcSet(d.src)} sizes={DRAWING_SIZES} alt={d.alt} className="fp1849-drawing-img" loading="lazy" />
                </m.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="fp1849-gallery-section alt-bg">
          <div className="container" style={{ paddingTop: "clamp(40px, 6vw, 80px)" }}>
            <m.div className="page-section-head centered" {...FADE_IN}>
              <h2 className="heading-lg" style={{ textTransform: "uppercase" }}>See the Finished Home</h2>
              <p className="fp1849-gallery-body">The 1604 floor plan built in Arizona City, AZ.</p>
            </m.div>
          </div>

          <m.div className="fp1849-carousel" {...FADE_IN}>
            <button
              className="fp1849-carousel-btn fp1849-carousel-prev"
              onClick={prev}
              aria-label="Previous photo"
              data-testid="fp1604-carousel-prev"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="fp1849-carousel-track">
              {[0, 1, 2].map((offset) => {
                const img = GALLERY_IMGS[(slideIndex + offset) % GALLERY_IMGS.length];
                return (
                  <img
                    key={`${slideIndex}-${offset}`}
                    src={img.src}
                    srcSet={planSrcSet(img.src)}
                    sizes={CAROUSEL_SIZES}
                    alt={img.alt}
                    className="fp1849-carousel-img"
                    loading="lazy"
                  />
                );
              })}
            </div>

            <button
              className="fp1849-carousel-btn fp1849-carousel-next"
              onClick={next}
              aria-label="Next photo"
              data-testid="fp1604-carousel-next"
            >
              <ChevronRight size={22} />
            </button>

            <div className="fp1849-carousel-dots" role="tablist">
              {GALLERY_IMGS.map((_, i) => (
                <button
                  key={i}
                  className={`fp1849-carousel-dot${i === slideIndex ? " active" : ""}`}
                  onClick={() => setSlideIndex(i)}
                  aria-label={`Photo ${i + 1}`}
                  aria-selected={i === slideIndex}
                  role="tab"
                />
              ))}
            </div>
          </m.div>

          <div className="container" style={{ paddingBottom: "clamp(40px, 6vw, 80px)" }}>
            <m.div style={{ textAlign: "center", marginTop: "32px" }} {...FADE_IN}>
              <Link
                href="/gallery/az-city-custom"
                className="btn btn-primary"
                data-testid="fp1604-gallery-link"
              >
                View Full Gallery <ArrowRight size={16} />
              </Link>
            </m.div>
          </div>
        </section>

        <CTA bgImage="/images/fp1849-cta.jpg" />
      </main>
      {lightbox !== null && (
        <div
          className="fp1849-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={DRAWINGS[lightbox].label}
          data-testid="fp1604-lightbox"
          onClick={closeLightbox}
        >
          <button
            className="fp1849-lightbox-close"
            onClick={closeLightbox}
            aria-label="Close"
            data-testid="fp1604-lightbox-close"
          >
            <X size={22} />
          </button>
          <img
            src={DRAWINGS[lightbox].src}
            alt={DRAWINGS[lightbox].alt}
            className="fp1849-lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </MotionConfig>
  );
}
