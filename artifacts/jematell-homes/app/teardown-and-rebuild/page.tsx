import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { pageMetadata } from "@/seo/metadata";
import { serviceJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/seo/jsonldBuilders";
import { JsonLd } from "@/seo/JsonLd";
import { Interlink } from "@/components/Interlink";
import { CTA } from "@/cta";
import { siteConfig } from "@/config/siteConfig";
import { faqLinks, refLinks, guideLinks } from "@/lib/servicePageLinks";

/**
 * /teardown-and-rebuild -- the service page for owners who want an old house
 * taken down and a new one built on the same lot. Search Console, October to
 * December 2026: "tear down house and rebuild arizona", "teardown and rebuild
 * arizona" and the Phoenix, Scottsdale and Paradise Valley wordings showed
 * only the FAQ answers, with no clicks, while other builders rank with a
 * service page. The owner confirmed on 2026-12-23 that Jematell handles the
 * demolition too. City rules are stated only where the city's own page was
 * read on 2026-12-30: Phoenix's demolition permit handout and demolition
 * requests page, Scottsdale's demolition application, and Maricopa County's
 * asbestos handbook. No prices: this is a service page (rule 9e).
 */
const PATH = "/teardown-and-rebuild";

export const metadata = pageMetadata({
  title: "Teardown and Rebuild Custom Homes in Phoenix",
  description:
    "Tear down an old house and build a new custom home on the same lot. One licensed builder for the demolition and the rebuild in Phoenix and Scottsdale.",
  canonical: PATH,
  image: "/images/spec-home.jpg",
});

/** The city and county pages the demolition section states its rules from. */
const SOURCES = {
  phoenixPermit: "https://www.phoenix.gov/content/dam/phoenix/pddsite/documents/trt/external/dsd_trt_pdf_00442.pdf",
  phoenixHistoric: "https://www.phoenix.gov/administration/departments/pdd/historic-preservation/demolition-requests.html",
  scottsdaleApplication: "https://ww2.scottsdaleaz.gov/Assets/ScottsdaleAZ/Building/APP_Demos.pdf",
  countyAsbestos: "https://www.maricopa.gov/DocumentCenter/View/76092/Asbestos-Handbook-PDF",
};

const BEFORE_DEMOLITION = [
  "can-i-tear-down-an-existing-house-and-rebuild-on-the-same-lot-in-arizona",
  "remodel-vs-tear-down-and-rebuild-which-is-better-in-arizona",
  "how-much-does-asbestos-abatement-cost-on-an-arizona-teardown-or-remodel",
  "how-to-find-out-if-you-can-build-on-a-lot-in-arizona",
];
const COST = [
  "how-much-does-it-cost-to-tear-down-and-rebuild-a-house-in-arizona",
  "how-much-does-it-cost-to-build-a-custom-home-in-phoenix",
  "how-much-does-it-cost-to-build-a-custom-home-in-scottsdale",
  "how-much-does-it-cost-to-build-a-custom-home-in-paradise-valley",
];
const RULES = [
  "building-codes/phoenix-building-permit-and-impact-fees",
  "building-codes/paradise-valley-residential-zoning-and-setbacks",
  "building-codes/paradise-valley-hillside-development-requirements",
];

const TEARDOWN_QA = [
  {
    question: "Do you handle the demolition, or do I hire that separately?",
    answer:
      "We handle the demolition as well as the new home, so you do not have to hire a separate demolition company first and a builder second.",
  },
  {
    question: "Can you leave part of the old house standing?",
    answer:
      "No. We build new single-family homes only, so we take the whole house down and start fresh. Remodels, additions and garage conversions are not work we do.",
  },
  {
    question: "Can I reuse the old water, sewer and power connections?",
    answer:
      "Sometimes. A lot that already had a house may have services at the street, but a bigger home can need a larger water meter or a heavier electrical service. We check the utilities before design starts, so you know what carries over.",
  },
  {
    question: "Can I use one of your floor plans on a teardown lot?",
    answer:
      "Yes, if the plan fits the lot's setbacks and coverage. We have fifteen in-house plans from 1,604 to 4,103 square feet, built as drawn or adjusted to your lot. You can also bring your own plan or have a home drawn from scratch.",
  },
  {
    question: "How long do plans and permits take?",
    answer:
      "Allow 2 to 4 months for plan review and permitting on the new home, depending on the city. Demolition has its own permit, and a historic review can add a waiting period, so check the address early.",
  },
  {
    question: "I have not bought the lot yet. Can you help?",
    answer:
      "Yes. Licensed real estate agents on our team can help you find and buy a lot. If it has an old house on it, tell us, and we will look at the teardown and the new home together.",
  },
];

export default function TeardownAndRebuildPage() {
  const sections = [
    {
      id: "teardown-before",
      label: "Before the house comes down",
      variant: "accordion" as const,
      items: faqLinks(BEFORE_DEMOLITION, { full: true }),
    },
    {
      id: "teardown-cost",
      label: "What it costs in Arizona",
      variant: "list" as const,
      items: faqLinks(COST),
    },
    {
      id: "teardown-rules",
      label: "Rules for the new house",
      variant: "cards" as const,
      // refLinks labels every entry "Arizona statute"; these three are city and town rules.
      items: refLinks(RULES).map((r) => ({ ...r, meta: "City rules" })),
    },
    {
      id: "teardown-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: guideLinks([
        "building-a-custom-home-in-phoenix-complete-guide",
        "building-a-custom-home-in-scottsdale-complete-guide",
        "building-a-custom-home-in-paradise-valley-complete-guide",
      ]),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Teardown and Rebuild",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Custom Homes", url: "/custom-homes" },
            { name: "Teardown and Rebuild", url: PATH },
          ]),
          faqPageJsonLd({
            url: PATH,
            items: TEARDOWN_QA.map((qa) => ({ question: qa.question, shortAnswer: qa.answer })),
          }),
        ]}
      />

      <section className="page-hero" style={{ alignItems: "center", minHeight: "65vh" }}>
        <ResponsiveImage name="cta-bg" className="page-hero-bg" alt="" widths={[768, 1280, 1920, 2500]} sizes="100vw" width={2500} height={1667} priority />
        <div className="page-hero-overlay" style={{ background: "linear-gradient(180deg, rgba(10,12,14,0.25) 0%, rgba(10,12,14,0.55) 100%)" }} />
        <div className="container page-hero-content" style={{ textAlign: "center", maxWidth: "100%" }}>
          <h1 className="page-hero-title hero-title" style={{ textTransform: "uppercase" }}>
            Teardown and Rebuild Custom Homes in Phoenix
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="teardown-answer">
            <p>
              Jematell Homes tears down an old house and builds a new custom home on the same lot. We handle the demolition and the
              rebuild, so one licensed builder carries the project from the old roof to the new keys. We are a family-owned Arizona
              general contractor, {siteConfig.contact.roc}, and we work in Phoenix, Scottsdale, Paradise Valley and across the Valley.
            </p>
            <p>
              A teardown makes sense when you love the address but not the house. Tell us where the lot is and what you want to build.
              Call <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">send us the address</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="teardown-process">
            <h2>How a teardown and rebuild works with us</h2>
            <ol>
              <li>
                <strong>We check the lot first.</strong>{" "}Before you spend money on demolition, we look at utilities, access and
                grading, and at what the zoning lets you build. An old house may sit closer to the lot line, or cover more of the lot,
                than a new one is allowed to.
              </li>
              <li>
                <strong>We plan the new home.</strong>{" "}Start from one of our <Link href="/floor-plans">floor plans</Link>, bring your
                own plan, or have a home drawn for the lot. Design before demolition, so the lot does not sit empty while you decide.
              </li>
              <li>
                <strong>We price it before we break ground.</strong>{" "}On a cost-plus build you get an itemized cost estimate, and we
                share the actual subcontractor bids with you. On our in-house plans or a simpler custom home, we can quote a flat-rate
                build cost up front instead.
              </li>
              <li>
                <strong>The old house comes down.</strong>{" "}That takes a demolition permit, an asbestos survey on an older home, and
                gas, power, water and sewer disconnected before the machines arrive. Then the debris goes and the lot is cleared.
              </li>
              <li>
                <strong>We build the new home.</strong>{" "}From here it runs like any other{" "}
                <Link href="/build-on-your-lot">build on your own lot</Link>. You get a written update every week: what was finished,
                what is next, and any decision we need from you.
              </li>
            </ol>

            <h2>Demolition rules in Phoenix, Scottsdale and Paradise Valley</h2>
            <p>Each city runs its own demolition permit, so the address decides the paperwork.</p>
            <ul>
              <li>
                <strong><Link href="/where-we-build/phoenix">Phoenix</Link>.</strong>{" "}Work cannot start until the permit is issued.
                The permit expires if the job, with all the debris cleared, is not finished within 60 days, as the city&apos;s{" "}
                <a href={SOURCES.phoenixPermit} target="_blank" rel="noopener noreferrer">demolition permit handout</a> says. A house on the National
                Register of Historic Places, or flagged as eligible for historic designation, goes through a{" "}
                <a href={SOURCES.phoenixHistoric} target="_blank" rel="noopener noreferrer">separate review</a> with a 60-calendar-day
                hold.
              </li>
              <li>
                <strong><Link href="/where-we-build/scottsdale">Scottsdale</Link>.</strong>{" "}The{" "}
                <a href={SOURCES.scottsdaleApplication} target="_blank" rel="noopener noreferrer">demolition application</a>{" "}asks for the
                contractor&apos;s ROC number, the method of demolition, the debris haul route and your plans for the site afterward. If
                protected native plants are on the lot, it asks for the native plant permit number too.
              </li>
              <li>
                <strong><Link href="/where-we-build/paradise-valley">Paradise Valley</Link>.</strong>{" "}The Town has its own
                demolition permit, and hillside lots carry extra steps. Our{" "}
                <Link href="/faq/can-i-tear-down-an-existing-house-and-rebuild-on-the-same-lot-in-arizona">same-lot teardown answer</Link>{" "}
                walks through them.
              </li>
            </ul>
            <p>
              On asbestos, Maricopa County&apos;s{" "}
              <a href={SOURCES.countyAsbestos} target="_blank" rel="noopener noreferrer">demolition handbook</a> says the federal demolition notice does not apply to taking down a single
              residential building with four or fewer units. It can apply when more than one building comes down in the same project,
              such as a house and a guest house. Either way, an older home should be surveyed before demolition.
            </p>

            <h2>Remodel or tear down?</h2>
            <p>
              Keep the house if the structure is sound and you can live with the layout. A teardown wins when the foundation, roof,
              plumbing and wiring all need replacing, when the floor plan cannot be fixed, or when the land is worth far more than the
              house on it. We only build new homes, so if a remodel is the better answer for you, we will not be the right builder. Our
              page on{" "}
              <Link href="/faq/remodel-vs-tear-down-and-rebuild-which-is-better-in-arizona">remodeling versus rebuilding</Link> helps you
              decide.
            </p>

            <h2>What a teardown and rebuild costs</h2>
            <p>
              Think of it as a new-home budget with a demolition line on top. The new home is the larger part by far, and its size,
              structure and finishes move the total most. On the demolition side, the size of the old house, a pool, a block wall
              structure and any asbestos all matter. For typical Arizona figures, see{" "}
              <Link href="/faq/how-much-does-it-cost-to-tear-down-and-rebuild-a-house-in-arizona">what it costs to tear down and rebuild</Link>{" "}
              and{" "}
              <Link href="/faq/how-much-does-it-cost-to-build-a-custom-home-in-phoenix">what a custom home costs to build in Phoenix</Link>.
              You can use any construction lender, and we work with the one you choose. See{" "}
              <Link href="/financing">financing your build</Link>.
            </p>

            <h2>Questions about tearing down and rebuilding</h2>
            {TEARDOWN_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/custom-homes" className="dt-back" data-testid="teardown-custom-homes-link">
              See every type of home we build <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning a teardown in Arizona" testid="teardown-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
