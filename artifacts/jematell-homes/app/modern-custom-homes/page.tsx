import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { pageMetadata } from "@/seo/metadata";
import { serviceJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/seo/jsonldBuilders";
import { JsonLd } from "@/seo/JsonLd";
import { Interlink } from "@/components/Interlink";
import { CTA } from "@/cta";
import { siteConfig } from "@/config/siteConfig";
import { faqLinks, guideLinks, termLinks } from "@/lib/servicePageLinks";

/**
 * /modern-custom-homes -- the service page for "modern custom home builder
 * phoenix", "contemporary home builders phoenix" and their near wordings,
 * about 1,000 showings at 36 to 63 with no clicks (Search Console, October to
 * December 2026). Statements about the business are the site's own: the Custom
 * Homes page, the Design-Build page, the gallery (Desert Retreat, Twilight
 * House) and the plan pages. The FAQ on modern and contemporary homes keeps
 * the definition; this page is for hiring. No prices: this is a service page
 * (rule 9e).
 */
const PATH = "/modern-custom-homes";

export const metadata = pageMetadata({
  title: "Modern Custom Home Builder in Phoenix",
  description:
    "Modern and contemporary custom homes in Phoenix and Scottsdale, designed for desert heat, your lot and your HOA, then permitted and built by one team.",
  canonical: PATH,
  image: "/images/spec-home.jpg",
});

const DESIGN = [
  "what-is-a-modern-or-contemporary-custom-home-in-arizona",
  "what-is-desert-contemporary-architecture-and-is-it-right-for-arizona",
  "how-do-large-glass-walls-and-sliding-pocket-doors-perform-in-arizona-heat",
  "how-to-design-a-custom-home-to-stay-cool-in-the-arizona-heat",
];
const PLANNING = [
  "what-roof-types-and-slopes-do-luxury-arizona-communities-allow",
  "what-are-lrv-paint-color-rules-in-north-scottsdale-luxury-communities",
  "how-does-hoa-design-review-affect-building-a-custom-home",
  "what-is-a-mid-century-modern-home-and-does-it-work-in-arizona",
];

const PAGE_QA = [
  {
    question: "How much does it cost to build a custom home in Phoenix?",
    answer:
      "The lot, the size, the structure and the finishes set the price, and large glass and flat-roof detailing add to it. We price your home from its plans, and on a cost-plus build you get an itemized cost estimate before we break ground. Our page on what a custom home costs in Phoenix covers typical figures for the area.",
  },
  {
    question: "Can you work with my architect?",
    answer:
      "Yes. Bring your architect or finished plans and we price and build from them. If you do not have a designer, our architect can draw the house from scratch.",
  },
  {
    question: "How long does it take to build a modern luxury home?",
    answer:
      "Design depends on how custom the house is. Then allow 2 to 4 months for plan review and permitting, followed by the build. Large glass doors and custom steel are often made to order, so choose them early.",
  },
  {
    question: "Can you help me find a lot for a modern home?",
    answer:
      "Yes. Licensed real estate agents on our team can help you find and buy one. Before you commit, we look at the views, the direction of the sun, the utilities and the design rules.",
  },
  {
    question: "Can you build a modern home on land I already own?",
    answer:
      "Yes. Send us the address or parcel number and we will look at the zoning, access, utilities and grading.",
  },
  {
    question: "When should I contact a builder?",
    answer:
      "Before the plans are finished, and before you buy the lot if you can. Early on, a change to the roof or the glass is a line on a drawing. Later it is a redesign.",
  },
  {
    question: "Will an HOA approve a modern home?",
    answer:
      "Many desert communities do, as long as the colors, roof, height and glass follow their guidelines. Some older communities were written around tile roofs and pitched forms. Read the design guidelines before you buy.",
  },
  {
    question: "Do you remodel existing homes in a modern style?",
    answer:
      "No. We build new single-family homes only. That includes a new modern home on a lot where an old house has to come down.",
  },
];

export default function ModernCustomHomesPage() {
  const sections = [
    {
      id: "modern-homes-design",
      label: "Designing a modern home",
      variant: "accordion" as const,
      items: faqLinks(DESIGN, { full: true }),
    },
    {
      id: "modern-homes-planning",
      label: "Rules and styles to check",
      variant: "list" as const,
      items: faqLinks(PLANNING),
    },
    {
      id: "modern-homes-terms",
      label: "Terms you will hear",
      variant: "cards" as const,
      items: termLinks(["parapet", "low-e-glass", "cool-roof", "thermal-mass"]),
    },
    {
      id: "modern-homes-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: guideLinks(["arizona-home-styles-guide", "custom-home-design-guide-arizona", "luxury-home-construction-arizona"]),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Modern Custom Homes",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Custom Homes", url: "/custom-homes" },
            { name: "Modern Custom Homes", url: PATH },
          ]),
          faqPageJsonLd({
            url: PATH,
            items: PAGE_QA.map((qa) => ({ question: qa.question, shortAnswer: qa.answer })),
          }),
        ]}
      />

      <section className="page-hero" style={{ alignItems: "center", minHeight: "65vh" }}>
        <ResponsiveImage name="cta-bg" className="page-hero-bg" alt="" widths={[768, 1280, 1920, 2500]} sizes="100vw" width={2500} height={1667} priority />
        <div className="page-hero-overlay" style={{ background: "linear-gradient(180deg, rgba(10,12,14,0.25) 0%, rgba(10,12,14,0.55) 100%)" }} />
        <div className="container page-hero-content" style={{ textAlign: "center", maxWidth: "100%" }}>
          <h1 className="page-hero-title hero-title" style={{ textTransform: "uppercase" }}>
            Modern Custom Home Builder in Phoenix
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="modern-homes-answer">
            <p>
              Jematell Homes designs and builds modern and contemporary custom homes in Phoenix, Scottsdale and across the Valley. We
              draw the house for your lot, price it as the plan develops, take it through permits and any HOA design review, and build
              it. We are family owned, based in Scottsdale and licensed in Arizona, {siteConfig.contact.roc}.
            </p>
            <p>
              Have a lot, a sketch or a folder of photos? Call <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">tell us what you have in mind</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="modern-homes-body">
            <h2>What a modern home needs in the desert</h2>
            <p>
              Clean lines and big glass look simple. In Phoenix they only work when the plan deals with the sun and the rain first.
              These are the decisions we settle on paper:
            </p>
            <ul>
              <li>
                <strong>Where the glass faces.</strong>{" "}We put the largest openings toward the view and the shade, and keep west
                glass small or well covered.
              </li>
              <li>
                <strong>How deep the roof reaches.</strong>{" "}A wide overhang or covered patio shades the glass in summer and gives
                you an outdoor room.
              </li>
              <li>
                <strong>How the flat roof drains.</strong>{" "}A flat roof is never truly flat. It needs slope, drains and an overflow
                path that can handle a monsoon storm, hidden behind the parapet.
              </li>
              <li>
                <strong>What the walls are made of.</strong>{" "}Smooth stucco, stone, metal and wood each age differently in full sun.
                We help you put the tougher materials where the sun is hardest.
              </li>
              <li>
                <strong>How open the plan is.</strong>{" "}Wide rooms without columns need bigger beams. That adds
                to the price, so decide early which rooms need it.
              </li>
            </ul>
            <p>
              Our answer on{" "}
              <Link href="/faq/how-do-large-glass-walls-and-sliding-pocket-doors-perform-in-arizona-heat">
                large glass walls in Arizona heat
              </Link>{" "}
              goes further into doors and glass.
            </p>

            <h2>Modern, contemporary or desert contemporary?</h2>
            <p>People often mix these words up. The difference helps when you talk to an architect or an HOA:</p>
            <div className="dt-tablewrap" tabIndex={0} role="region" aria-label="Modern home styles compared">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Style</th>
                    <th scope="col">What it looks like</th>
                    <th scope="col">Where it fits</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Modern</td>
                    <td>Flat roofs, straight lines, little trim</td>
                    <td>Infill lots in Phoenix, lots with few design rules</td>
                  </tr>
                  <tr>
                    <td>Desert contemporary</td>
                    <td>Low and long, with stone, steel and earth colors</td>
                    <td>North Scottsdale, Carefree, Cave Creek and Paradise Valley</td>
                  </tr>
                  <tr>
                    <td>Modern farmhouse</td>
                    <td>Pitched roof, simple shapes, light walls</td>
                    <td>Acreage in Rio Verde and other open areas</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Finished homes to look at</h2>
            <p>
              <Link href="/gallery/desert-retreat">Desert Retreat</Link> is a modern
              custom home in Rio Verde with mountain views. <Link href="/gallery/twilight-house">Twilight House</Link> opens to a
              covered patio through a wide glass slider. <Link href="/gallery/modern-farmhouse">Modern Farmhouse</Link> is a two-story
              home in Rio Verde. All three have pitched roofs, so look at them for the rooms, the finishes and the outdoor space.
            </p>
            <p>
              You can also start from one of our <Link href="/floor-plans">fifteen floor plans</Link> and change the outside, the glass
              and the finishes. That costs less design time than a blank page. See how{" "}
              <Link href="/semi-custom-homes">semi-custom homes</Link> work.
            </p>

            <h2>How we build a modern custom home</h2>
            <ol>
              <li>
                <strong>First talk.</strong>{" "}Your lot, your must-haves, your budget and the homes you like.
              </li>
              <li>
                <strong>The lot.</strong>{" "}We check zoning, height, slope, utilities and any HOA rules on roofs and colors.
              </li>
              <li>
                <strong>The design.</strong>{" "}Our architect draws the house, or works from your plans, and an engineer covers the
                structure where the design calls for it.
              </li>
              <li>
                <strong>The price.</strong>{" "}On a cost-plus build you see an itemized cost estimate before we
                break ground, and we share the actual subcontractor bids.
              </li>
              <li>
                <strong>Selections.</strong>{" "}Windows, doors, steel and tile are chosen before they hold up the job.
              </li>
              <li>
                <strong>Permits and construction.</strong>{" "}Allow 2 to 4 months for plan review and permitting. During the build you
                get a written update every week.
              </li>
            </ol>
            <p>
              One team handles all of it. Read more about <Link href="/design-build">design-build</Link> and our{" "}
              <Link href="/warranty">builder warranty</Link>.
            </p>

            <h2>Keeping a modern home on budget</h2>
            <p>
              A few choices move the price of a modern home more than the rest: the width of the glass doors, the length of the open
              spans, the number of corners in the walls and the amount of stone or steel outside. Tell us which matter most to you. We
              can spend there and keep the rest plain, which suits the style anyway.
            </p>
            <p>
              For the area&apos;s typical figures, see{" "}
              <Link href="/faq/how-much-does-it-cost-to-build-a-custom-home-in-phoenix">what a custom home costs in Phoenix</Link> and{" "}
              <Link href="/faq/cost-to-build-a-house-per-square-foot-in-arizona">the cost per square foot in Arizona</Link>.
            </p>

            <h2>Where we build modern homes</h2>
            <p>
              We build in <Link href="/where-we-build/phoenix">Phoenix</Link>,{" "}
              <Link href="/where-we-build/scottsdale">Scottsdale</Link>,{" "}
              <Link href="/where-we-build/paradise-valley">Paradise Valley</Link>,{" "}
              <Link href="/where-we-build/cave-creek">Cave Creek</Link>, <Link href="/where-we-build/carefree">Carefree</Link> and{" "}
              <Link href="/where-we-build/rio-verde">Rio Verde</Link>. See <Link href="/where-we-build">every town we build in</Link>, or
              read how we handle <Link href="/luxury-home-builder">luxury homes</Link>.
            </p>

            <h2>Questions about building a modern home</h2>
            {PAGE_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/faq/topics/architectural-styles" className="dt-back" data-testid="modern-homes-topic-link">
              More on home styles in Arizona <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning a modern home" testid="modern-homes-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
