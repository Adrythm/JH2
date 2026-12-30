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
 * /design-build -- the service page for "design build homes phoenix", "design
 * build custom homes phoenix" and "custom home design and build phoenix",
 * which showed the Phoenix town page at 37 to 50 with no clicks (Search
 * Console, October to December 2026). Statements about the business are the
 * site's own: the Custom Homes page (design with our architects, permits,
 * weekly updates), the Floor Plans page (our architect can draw a home from
 * scratch, or bring a plan) and the architect FAQ (design and construction in
 * one team, an engineer for the structural seal). The FAQ on design-build vs.
 * design-bid-build keeps the comparison; this page is for hiring. No prices:
 * this is a service page (rule 9e).
 */
const PATH = "/design-build";

export const metadata = pageMetadata({
  title: "Design-Build Custom Homes in Phoenix",
  description:
    "Design-build custom homes in Phoenix and Scottsdale: one team draws your plans, prices them as they develop, handles the permits and builds the house.",
  canonical: PATH,
  image: "/images/spec-home.jpg",
});

const DESIGN = [
  "do-i-need-an-architect-to-build-a-custom-home-in-arizona",
  "do-house-plans-need-an-engineer-or-architect-stamp",
  "how-big-should-a-custom-home-be-and-how-do-you-plan-the-room-program",
  "how-to-design-a-custom-home-to-stay-cool-in-the-arizona-heat",
];
const HIRING = [
  "design-build-vs-design-bid-build",
  "what-is-a-pre-construction-agreement-with-a-home-builder",
  "how-much-do-custom-house-plans-cost-in-arizona",
  "how-long-does-it-take-to-build-a-custom-home-in-arizona",
];

const DESIGN_BUILD_QA = [
  {
    question: "Do I need my own architect?",
    answer:
      "No. Our architect can draw your home from scratch, and an engineer is brought in for the structural seal when the design calls for it. If you already work with an architect or designer you like, bring them along.",
  },
  {
    question: "I already have plans. Can you still build it?",
    answer:
      "Yes. Bring us the plans and tell us about the lot. We check whether the house fits the lot's setbacks, slope and utilities, and we price it from your drawings.",
  },
  {
    question: "When will I know what the house costs?",
    answer:
      "You talk about budget at the start, and we price the plan as it develops. On a cost-plus build you get an itemized cost estimate before we break ground, and we share the actual subcontractor bids with you. On an in-house plan or a simpler custom home, we can quote a flat-rate build cost up front.",
  },
  {
    question: "How long does it take to design, permit and build a custom home in Phoenix?",
    answer:
      "Design depends on how custom the house is. After that, allow 2 to 4 months for plan review and permitting, then the build itself. Starting from one of our floor plans shortens the design stage.",
  },
  {
    question: "Do you need a finished idea before we talk?",
    answer:
      "No. A rough size, a few must-haves and the lot are enough to start. If you do not have a lot, licensed real estate agents on our team can help you find and buy one.",
  },
  {
    question: "Who is considered the best home builder in Arizona?",
    answer:
      "There is no official ranking, so check for yourself. Look up the license with the Arizona Registrar of Contractors, visit homes the builder has finished, call past owners, and ask how the price is built and how often you will hear from them. Do that with every builder on your list, us included.",
  },
  {
    question: "Do you design and build remodels or additions?",
    answer: "No. We design and build new single-family homes only. That includes a new home on a lot where an old house has to come down.",
  },
];

export default function DesignBuildPage() {
  const sections = [
    {
      id: "design-build-design",
      label: "Designing the house",
      variant: "accordion" as const,
      items: faqLinks(DESIGN, { full: true }),
    },
    {
      id: "design-build-hiring",
      label: "Before you hire a design-build team",
      variant: "list" as const,
      items: faqLinks(HIRING),
    },
    {
      id: "design-build-terms",
      label: "Terms you will hear",
      variant: "cards" as const,
      items: termLinks(["design-build", "design-bid-build"]),
    },
    {
      id: "design-build-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: guideLinks([
        "custom-home-design-guide-arizona",
        "building-a-custom-home-in-phoenix-complete-guide",
        "choosing-a-custom-home-builder-in-arizona-complete-guide",
      ]),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Design-Build Custom Homes",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Custom Homes", url: "/custom-homes" },
            { name: "Design-Build", url: PATH },
          ]),
          faqPageJsonLd({
            url: PATH,
            items: DESIGN_BUILD_QA.map((qa) => ({ question: qa.question, shortAnswer: qa.answer })),
          }),
        ]}
      />

      <section className="page-hero" style={{ alignItems: "center", minHeight: "65vh" }}>
        <ResponsiveImage name="cta-bg" className="page-hero-bg" alt="" widths={[768, 1280, 1920, 2500]} sizes="100vw" width={2500} height={1667} priority />
        <div className="page-hero-overlay" style={{ background: "linear-gradient(180deg, rgba(10,12,14,0.25) 0%, rgba(10,12,14,0.55) 100%)" }} />
        <div className="container page-hero-content" style={{ textAlign: "center", maxWidth: "100%" }}>
          <h1 className="page-hero-title hero-title" style={{ textTransform: "uppercase" }}>
            Design-Build Custom Homes in Phoenix
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="design-build-answer">
            <p>
              Jematell Homes is a design-build custom home builder for Phoenix, Scottsdale and the rest of the Valley. One team draws
              your home, prices it as the plan develops, takes it through permits and builds it. We are family owned, based in
              Scottsdale and licensed in Arizona, {siteConfig.contact.roc}.
            </p>
            <p>
              That means the people drawing the house also have to build it, on your lot and to your budget. Call{" "}
              <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">tell us what you have in mind</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="design-build-process">
            <h2>From first sketch to keys, with one team</h2>
            <ol>
              <li>
                <strong>We talk about how you live.</strong>{" "}Rooms, must-haves, budget and timing. If you have photos or a sketch,
                bring them.
              </li>
              <li>
                <strong>We read the lot.</strong>{" "}Utilities, access, grading and what the zoning allows. In Phoenix that is often an
                infill lot with neighbors close by. In Cave Creek or Rio Verde it can mean a well, a septic system and a wash.
              </li>
              <li>
                <strong>We draw the house.</strong>{" "}Our architect turns your ideas into plans, or we start from one of our{" "}
                <Link href="/floor-plans">fifteen floor plans</Link> and adjust it. An engineer covers the structure where the design
                calls for one.
              </li>
              <li>
                <strong>We price it while it can still change.</strong>{" "}A choice that breaks the budget shows up on paper, not halfway
                through framing. You see an itemized estimate, or a flat-rate cost on a simpler home, before we break ground.
              </li>
              <li>
                <strong>We handle the permits.</strong>{" "}Allow 2 to 4 months for plan review and permitting, depending on the city or
                county. When the reviewer has a question, the answer comes from the same team that drew the plans.
              </li>
              <li>
                <strong>We build it.</strong>{" "}You get a written update every week, a full draw schedule at the start and our{" "}
                <Link href="/warranty">builder warranty</Link> at the end.
              </li>
            </ol>

            <h2>Design-build or a separate architect?</h2>
            <p>
              The other route is to hire an architect, finish the plans, then send them out for bids. Both can lead to a good house.
            </p>
            <ul>
              <li>
                <strong>Design-build fits</strong>{" "}when you want one team to answer for both the drawings and the house, and you want
                to know what a choice costs while you are making it.
              </li>
              <li>
                <strong>A separate architect fits</strong>{" "}when you want an independent designer, or you want several builders to bid
                on the same finished plans. You take on more of the coordination, and a plan can come back over budget.
              </li>
              <li>
                <strong>With design-build, check the builder first.</strong>{" "}You choose the team before the drawings exist. Look up the
                license, visit finished homes and ask how the design work is paid for if you stop there.
              </li>
            </ul>
            <p>
              Our page on <Link href="/faq/design-build-vs-design-bid-build">design-build versus design-bid-build</Link> compares the two
              step by step.
            </p>

            <h2>Designed for living in Phoenix, AZ</h2>
            <p>
              A Phoenix house has to handle heat, low sun in the west and hard monsoon rain. That affects which way the house faces,
              how deep the patios are, where the glass goes and how water leaves the lot. It costs little to settle these in the plan
              and a lot to fix them later. See the{" "}
              <Link href="/gallery">homes we have finished</Link>, from modern farmhouses to desert homes in Rio Verde.
            </p>

            <h2>How the town changes the design</h2>
            <p>The same plan does not work everywhere. Each town page has the details, and these are the rules that shape the drawing first:</p>
            <ul>
              <li>
                <strong><Link href="/where-we-build/phoenix">Phoenix</Link>.</strong>{" "}Yards, lot coverage and a 30 foot height limit
                on many residential lots. An infill lot also has neighbors to plan around.
              </li>
              <li>
                <strong><Link href="/where-we-build/scottsdale">Scottsdale</Link>.</strong>{" "}In the north, part of a desert lot often
                has to stay natural, so the area you can build on is smaller than the lot. Many communities review the design too.
              </li>
              <li>
                <strong><Link href="/where-we-build/paradise-valley">Paradise Valley</Link>.</strong>{" "}One-acre lots, a cap on floor
                area and extra steps on hillsides.
              </li>
              <li>
                <strong><Link href="/where-we-build/cave-creek">Cave Creek</Link> and{" "}
                <Link href="/where-we-build/rio-verde">Rio Verde</Link>.</strong>{" "}Room for a casita or an RV garage. The well or
                hauled water, the septic system and the washes need a place on the site plan before the house does.
              </li>
            </ul>

            <h2>What to bring to the first talk</h2>
            <ul>
              <li>The address or parcel number of your lot, if you have one.</li>
              <li>A rough size, the number of bedrooms and anything the house must have, such as a casita or a shop.</li>
              <li>The budget you are comfortable with, for the house and for getting the lot ready.</li>
              <li>Your HOA&apos;s design guidelines, if the lot is in one.</li>
              <li>Where you are with financing. You can use any construction lender. See <Link href="/financing">financing your build</Link>.</li>
            </ul>

            <h2>What we design and build</h2>
            <ul>
              <li><Link href="/custom-homes">Fully custom homes</Link>, drawn for you and your lot.</li>
              <li><Link href="/build-on-your-lot">Homes on land you already own</Link>, from city lots to rural acreage.</li>
              <li><Link href="/luxury-home-builder">Luxury homes</Link> in Scottsdale, Paradise Valley and Phoenix.</li>
              <li><Link href="/casitas-and-guest-houses">Casitas and guest houses</Link>, and <Link href="/rv-garages">RV garages</Link>.</li>
            </ul>
            <p>
              See <Link href="/where-we-build">every town we build in</Link>, across the Valley and into Pinal County.
            </p>

            <h2>What a design-build home costs</h2>
            <p>
              The lot, the size, the structure and the finishes set the price. We price your home from its plans and confirm the number
              before work starts. For the area&apos;s typical build costs, see{" "}
              <Link href="/faq/how-much-does-it-cost-to-build-a-custom-home-in-phoenix">what a custom home costs in Phoenix</Link>. For
              what a set budget can buy, see{" "}
              <Link href="/faq/cost-to-build-a-house-per-square-foot-in-arizona">the cost per square foot in Arizona</Link>.
            </p>

            <h2>Questions about design-build with us</h2>
            {DESIGN_BUILD_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/faq/topics/choosing-a-custom-home-builder" className="dt-back" data-testid="design-build-topic-link">
              More on choosing a custom home builder <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning a design-build home" testid="design-build-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
