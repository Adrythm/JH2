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
 * /semi-custom-homes -- the service page for "semi custom home builder
 * arizona" and its near wordings, which showed a glossary entry, the home page
 * and a blog post, with no clicks (Search Console, October to December 2026).
 * What the service is comes from the site's own record: the glossary and the
 * gallery say Jematell builds semi-custom homes, the Floor Plans page offers
 * fifteen in-house plans built as drawn or adjusted to the lot, and the plan
 * details below are each plan page's own stat bar. No prices: this is a
 * service page (rule 9e). The FAQ on semi-custom vs. fully custom keeps the
 * comparison; this page is for hiring.
 */
const PATH = "/semi-custom-homes";

export const metadata = pageMetadata({
  title: "Semi-Custom Home Builder in Arizona",
  description:
    "Semi-custom home builder in Arizona: pick one of fifteen floor plans, adjust it to your lot, choose your finishes, and we build it on land you own.",
  canonical: PATH,
  image: "/images/spec-home.jpg",
});

const PLANS: { id: string; name: string; note: string }[] = [
  { id: "1604", name: "1604", note: "single story, 3 bedrooms, 2 baths and a 2-car garage in 1,604 square feet" },
  { id: "2045", name: "2045", note: "2 bedrooms with an attached casita, and an RV garage beside a 2.5-car bay" },
  { id: "2194", name: "2194", note: "3 bedrooms plus an office, a 2-car garage and an RV garage" },
  { id: "2616", name: "2616", note: "3 bedrooms, a study, a gated courtyard and a 3-car garage" },
  { id: "2997", name: "2997", note: "a modern farmhouse with 5 bedrooms, 3.5 baths and a bonus room" },
  { id: "3610", name: "3610", note: "4 bedrooms, a study and a 4-car garage with a shop" },
  { id: "4103", name: "4103", note: "3 en-suite bedrooms, a bonus room, a den, a wine room and a 4-car garage" },
];

const COMPARE = [
  "semi-custom-vs-fully-custom-home-arizona",
  "stock-house-plans-vs-custom-designed-plans",
  "tract-home-vs-custom-home",
  "how-do-finish-selections-work-in-a-custom-home",
];
const BUDGET = [
  "how-much-does-it-cost-to-build-a-custom-home-in-arizona",
  "cost-to-build-a-house-per-square-foot-in-arizona",
  "what-is-a-builder-allowance-and-what-happens-if-you-go-over",
  "how-many-square-feet-should-a-custom-home-be",
];

const SEMI_QA = [
  {
    question: "Do you build semi-custom homes on land I already own?",
    answer:
      "Yes. Building on your own lot is most of what we do. We check the lot for utilities, access and grading, then handle the permits, engineering, site prep and the build. If you do not have a lot yet, licensed real estate agents on our team can help you find and buy one.",
  },
  {
    question: "What can I change on a semi-custom plan?",
    answer:
      "You choose the finishes, and we can adjust the plan to your lot and how you live. Tell us your changes before the drawings go to the city, because a layout change after that means new drawings and another review. We are clear from the start about which options are fixed and which are open.",
  },
  {
    question: "Can I get a set price before you build?",
    answer:
      "On one of our in-house plans we can quote a flat-rate build cost up front. If you would rather see every line, a cost-plus build gives you an itemized estimate before we break ground, and we share the actual subcontractor bids with you.",
  },
  {
    question: "Can I bring my own floor plan?",
    answer:
      "Yes. You can bring a plan you found, or have our architect draw one from scratch. Once a plan is drawn new for you, that is a fully custom home, and we build those too.",
  },
  {
    question: "How long does the permit stage take?",
    answer:
      "Allow 2 to 4 months for plan review and permitting, depending on the city or county. Starting from a plan that already exists shortens the design stage before that.",
  },
  {
    question: "Can I use my own lender?",
    answer:
      "Yes. We are a builder, not a lender. You can use any construction lender, and we coordinate the draws, inspections and closing paperwork with the one you choose.",
  },
];

export default function SemiCustomHomesPage() {
  const sections = [
    {
      id: "semi-compare",
      label: "Compare your options",
      variant: "accordion" as const,
      items: faqLinks(COMPARE, { full: true }),
    },
    {
      id: "semi-budget",
      label: "Budget and size",
      variant: "list" as const,
      items: faqLinks(BUDGET),
    },
    {
      id: "semi-terms",
      label: "Terms you will hear",
      variant: "cards" as const,
      items: termLinks(["semi-custom-home", "allowance", "spec-home"]),
    },
    {
      id: "semi-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: guideLinks([
        "how-to-build-a-custom-home-in-arizona",
        "custom-home-design-guide-arizona",
        "choosing-a-custom-home-builder-in-arizona-complete-guide",
      ]),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Semi-Custom Home Building",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Custom Homes", url: "/custom-homes" },
            { name: "Semi-Custom Homes", url: PATH },
          ]),
          faqPageJsonLd({
            url: PATH,
            items: SEMI_QA.map((qa) => ({ question: qa.question, shortAnswer: qa.answer })),
          }),
        ]}
      />

      <section className="page-hero" style={{ alignItems: "center", minHeight: "65vh" }}>
        <ResponsiveImage name="cta-bg" className="page-hero-bg" alt="" widths={[768, 1280, 1920, 2500]} sizes="100vw" width={2500} height={1667} priority />
        <div className="page-hero-overlay" style={{ background: "linear-gradient(180deg, rgba(10,12,14,0.25) 0%, rgba(10,12,14,0.55) 100%)" }} />
        <div className="container page-hero-content" style={{ textAlign: "center", maxWidth: "100%" }}>
          <h1 className="page-hero-title hero-title" style={{ textTransform: "uppercase" }}>
            Semi-Custom Home Builder in Arizona
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="semi-custom-answer">
            <p>
              Jematell Homes is a semi-custom home builder in Arizona. You start with one of our fifteen floor plans, we adjust it to
              your lot and how you live, you choose the finishes, and we build it on land you own. We are family owned, based in
              Scottsdale and licensed in Arizona, {siteConfig.contact.roc}.
            </p>
            <p>
              Semi-custom suits you if you want a home that feels like yours without starting from a blank page. Call{" "}
              <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">tell us about your lot</Link>, and we will talk through which plan could fit it.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="semi-custom-process">
            <h2>Start with a plan we already have</h2>
            <p>
              Our plans run from 1,604 to 4,103 square feet, and most of them are single story. Each plan page has the drawings and the
              elevations. A few to start with:
            </p>
            <ul>
              {PLANS.map((p) => (
                <li key={p.id}>
                  <Link href={`/floor-plans/${p.id}`}>The {p.name} plan</Link>: {p.note}.
                </li>
              ))}
            </ul>
            <p>
              See <Link href="/floor-plans">all fifteen floor plans</Link>, or look through the{" "}
              <Link href="/gallery">homes we have finished</Link>.
            </p>

            <h2>What you choose and what stays set</h2>
            <ul>
              <li>
                <strong>Yours to choose:</strong>{" "}flooring, cabinets, countertops, tile, fixtures, paint and lighting.
              </li>
              <li>
                <strong>Open to adjust early:</strong>{" "}how the plan sits on your lot, and changes to the layout that suit how you
                live. The sooner you raise them, the easier they are to draw and price.
              </li>
              <li>
                <strong>Mostly set:</strong>{" "}the core of the plan, such as its overall shape and the walls that carry the roof. If
                you want to redraw those, a <Link href="/custom-homes">fully custom home</Link> is the better path, and we build those
                too.
              </li>
            </ul>

            <h2>How we build a semi-custom home with you</h2>
            <ol>
              <li>
                <strong>We look at your lot.</strong>{" "}We check utilities, access and grading, because the lot decides which plans fit.
                No lot yet? Our licensed agents can help you <Link href="/buy-a-lot-with-us">find and buy one</Link>.
              </li>
              <li>
                <strong>You pick a plan and we adjust it.</strong>{" "}Setbacks, slope, the view and the afternoon sun all shape how the
                house should sit.
              </li>
              <li>
                <strong>We price it.</strong>{" "}On our in-house plans we can quote a flat-rate build cost up front. You can also build
                cost-plus, with an itemized estimate before we break ground.
              </li>
              <li>
                <strong>We handle permits and site prep.</strong>{" "}That includes the engineering your city or county asks for with the
                plans.
              </li>
              <li>
                <strong>We build, and write to you every week.</strong>{" "}Each update says what was finished, what is next and what we
                need you to decide. Every home comes with our <Link href="/warranty">builder warranty</Link>.
              </li>
            </ol>

            <h2>Semi-custom, fully custom or move-in ready?</h2>
            <ul>
              <li>
                <strong>Semi-custom</strong>{" "}starts from an existing plan. There is less to design, and the cost is easier to pin down
                early.
              </li>
              <li>
                <strong>Fully custom</strong>{" "}starts from a blank page. It suits an unusual lot or a layout no plan offers, and it
                takes more time and more decisions.
              </li>
              <li>
                <strong>Move-in ready</strong>{" "}means we chose the plan and the finishes already. See our{" "}
                <Link href="/spec-homes">spec homes</Link>.
              </li>
            </ul>
            <p>
              Still weighing it up? Read{" "}
              <Link href="/faq/semi-custom-vs-fully-custom-home-arizona">semi-custom versus fully custom</Link> side by side.
            </p>

            <h2>Where we build semi-custom homes</h2>
            <p>
              We build across the Phoenix area and into Pinal County, including{" "}
              <Link href="/where-we-build/scottsdale">Scottsdale</Link>, <Link href="/where-we-build/phoenix">Phoenix</Link>,{" "}
              <Link href="/where-we-build/rio-verde">Rio Verde</Link>, <Link href="/where-we-build/cave-creek">Cave Creek</Link>,{" "}
              <Link href="/where-we-build/queen-creek">Queen Creek</Link>, <Link href="/where-we-build/mesa">Mesa</Link>,{" "}
              <Link href="/where-we-build/surprise">Surprise</Link> and{" "}
              <Link href="/where-we-build/casa-grande">Casa Grande</Link>. See{" "}
              <Link href="/where-we-build">every town we build in</Link>.
            </p>

            <h2>What a semi-custom home costs in Arizona</h2>
            <p>
              The plan&apos;s size, your finishes and the lot set the price. A flat lot with utilities at the street costs less to
              prepare than a sloped one that needs a well, septic and a long power run. For the going rates, see{" "}
              <Link href="/faq/how-much-does-it-cost-to-build-a-custom-home-in-arizona">what it costs to build a custom home in Arizona</Link>{" "}
              and <Link href="/faq/cost-to-build-a-house-per-square-foot-in-arizona">the cost per square foot</Link>. We price your home
              from your plan and your lot, and confirm the number before work starts.
            </p>

            <h2>Questions about semi-custom homes</h2>
            {SEMI_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/floor-plans" className="dt-back" data-testid="semi-custom-plans-link">
              Browse all fifteen floor plans <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning a semi-custom home" testid="semi-custom-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
