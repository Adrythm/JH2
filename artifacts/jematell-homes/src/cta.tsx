"use client";
import { ResponsiveImage } from "./components/ResponsiveImage";
import { ArrowRight } from "lucide-react";
import { useContactForm } from "./contact-form";
import { siteConfig } from "./config/siteConfig";

/**
 * Backdrops passed as bgImage that have a WebP ladder in public/images
 * (scripts/gen-image-variants.mjs). The original JPEG is 3600x2400 and 7.4MB;
 * served raw it was the heaviest file on every floor plan page. Through the
 * ladder a phone takes the 768w rung (about 25KB). The original stays the
 * <img> fallback.
 */
export const BG_LADDERS: Record<string, { name: string; widths: number[]; width: number; height: number }> = {
  "/images/fp1849-cta.jpg": { name: "fp1849-cta", widths: [768, 1280, 1920, 2500], width: 3600, height: 2400 },
  // Custom Homes' closing band (PageCTA in views/ContentPage.tsx): the
  // original is 6191x4127 and 3.8MB; the 768w rung is about 15KB.
  "/images/custom-homes-cta.jpg": { name: "custom-homes-cta", widths: [768, 1280, 1920, 2500], width: 6191, height: 4127 },
};

/**
 * `phone` adds a call link under the button, for pages whose closing band is
 * the reader's last step (the home page). Off by default, so the band on
 * every other page is unchanged.
 */
export function CTA({
  bgImage,
  phone = false,
  eyebrow = "Build With Us",
  title = "Begin Your Build",
  body = "Relax while we manage every detail, throughout the entire process. Tell us about your vision, and we'll be in touch to schedule a consultation.",
  buttonLabel = "Start Your Build",
}: {
  bgImage?: string;
  phone?: boolean;
  eyebrow?: string;
  title?: string;
  body?: string;
  buttonLabel?: string;
} = {}) {
  const { open: openContactForm } = useContactForm();
  const ladder = bgImage ? BG_LADDERS[bgImage] : undefined;

  return (
    <section className="cta" id="contact">
      {ladder
        ? <ResponsiveImage
            name={ladder.name}
            className="cta-bg"
            alt=""
            widths={ladder.widths}
            sizes="100vw"
            width={ladder.width}
            height={ladder.height}
          />
        : bgImage
        ? <img src={bgImage} className="cta-bg" alt="" aria-hidden="true" loading="lazy" />
        : <ResponsiveImage
            name="cta-bg"
            className="cta-bg"
            alt="Desert landscape"
            widths={[768, 1280, 1920, 2500]}
            sizes="100vw"
            width={2500}
            height={1667}
          />
      }
      <div className="cta-overlay" />

      <div className="container">
        <div
          className="cta-grid"
          style={{ gridTemplateColumns: "1fr", textAlign: "center", maxWidth: 760, marginInline: "auto" }}
        >
          <div className="cta-content">
            <span className="eyebrow" style={{ color: 'var(--color-bone)' }}>{eyebrow}</span>
            <h2 className="heading-lg" style={{ textTransform: 'uppercase' }}>{title}</h2>
            <p style={{ marginInline: "auto" }}>
              {body}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              data-testid="cta-button"
              onClick={openContactForm}
              style={{ marginTop: 32 }}
            >
              {buttonLabel} <ArrowRight size={18} />
            </button>
            {phone ? (
              <p className="cta-call" data-testid="cta-call">
                Or call{" "}
                <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a>
                , {siteConfig.contact.hours}.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
