import Link from "next/link";
import { preload } from "react-dom";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/seo/metadata";
import { serviceJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/seo/jsonldBuilders";
import { JsonLd } from "@/seo/JsonLd";
import { Interlink } from "@/components/Interlink";
import { CTA } from "@/cta";
import { siteConfig } from "@/config/siteConfig";
import { blogLinks, faqLinks, termLinks } from "@/lib/servicePageLinks";

/**
 * /add-an-rv-garage -- the page for people who already have the house: "rv
 * garage for existing home arizona" and "add an rv garage to existing home".
 * /rv-garages keeps "rv garage builder" and the searches for a garage built
 * with a new home; this page links up to it and does not repeat its door,
 * slab or Scottsdale and Queen Creek passages. The owner confirmed the work
 * is offered for any home. The page does not claim a finished garage at an
 * existing home: the one in the gallery was built with its house. Limits come
 * from the Maricopa County Zoning Ordinance (Section 806, December 10, 2025),
 * Phoenix's zoning questions sheet (every page reads "Revised 1/29/13") and
 * Surprise's proposed code edits (2026), which print the 55% note in Table
 * 106-2c as existing language. No prices: this is a service page (rule 9e).
 */
const PATH = "/add-an-rv-garage";

export const metadata = pageMetadata({
  title: "RV Garage for an Existing Home in Arizona",
  description:
    "Already have the house? See if an RV garage will fit your lot, what to check before you draw it, and how we plan, permit and build one around Phoenix.",
  canonical: PATH,
  image: "/images/rv-garage-rio-verde.jpg",
});

// The RV garage photo the journal already uses. Decorative: it is not the Rio Verde home.
const HERO = "/images/cdn/1772737689013__RV-Garage.webp";
const HERO_SRCSET =
  "/images/cdn/1772737689013__RV-Garage-768.webp 768w, /images/cdn/1772737689013__RV-Garage-1280.webp 1280w, /images/cdn/1772737689013__RV-Garage.webp 1413w";

const PLANNING = [
  "attached-vs-detached-rv-garage-arizona",
  "rv-garage-dimensions-arizona",
  "rv-garage-hookups-and-utilities-arizona",
  "how-thick-should-an-rv-garage-slab-be-arizona",
];
const COST_RULES = [
  "cost-to-build-an-rv-garage-in-arizona",
  "can-i-park-an-rv-in-my-driveway-under-an-hoa-in-arizona",
  "can-you-build-a-casita-above-or-beside-an-rv-garage-arizona",
];
const READING = [
  "why-adding-an-rv-garage-is-a-smart-investment-for-your-arizona-home",
  "designing-a-custom-rv-garage",
];

const PAGE_QA = [
  {
    question: "Can you build an RV garage if you did not build my house?",
    answer:
      "Yes. We build RV garages for any home, not only the homes we build. We need to see the lot, the house and any plans or survey you have.",
  },
  {
    question: "Do I need a permit to add an RV garage?",
    answer:
      "Plan on one. Phoenix requires a construction permit for a garage, and other cities and the county run their own review. We prepare the plans and handle the permit.",
  },
  {
    question: "How much does it cost to add an RV garage to a house?",
    answer:
      "It depends on the size, the slab, the finish and how far power, water and sewer have to run. Our RV garage cost guide gives typical Arizona ranges. For your lot, we look first and then write an itemized estimate.",
  },
  {
    question: "How long does it take to add one?",
    answer:
      "Allow 2 to 4 months for plan review and permitting before the work starts. HOA review can add to that. Construction time depends on the size, the slab and the site work, so ask us once we have seen the lot.",
  },
  {
    question: "Will my HOA allow an RV garage?",
    answer:
      "Ask before you pay for full plans. Many HOAs review the height, the roof, the color and which way the door faces. Send us the rules with your address and we will plan around them.",
  },
  {
    question: "Can I add an RV garage if my house is on septic?",
    answer:
      "Often, yes. The garage and the path to it need to stay off the tank, the leach field and the reserve area. If you want a place to empty the coach, the county has to agree that the system can take it.",
  },
];

export default function AddAnRvGaragePage() {
  // The hero is the page's largest paint: preload the rung the <img> picks.
  preload(HERO, { as: "image", fetchPriority: "high", imageSrcSet: HERO_SRCSET, imageSizes: "100vw", type: "image/webp" });
  const sections = [
    {
      id: "add-rv-garage-planning",
      label: "Size, slab and hookups",
      variant: "accordion" as const,
      items: faqLinks(PLANNING, { full: true }),
    },
    {
      id: "add-rv-garage-cost",
      label: "Cost and rules",
      variant: "list" as const,
      items: faqLinks(COST_RULES),
    },
    {
      id: "add-rv-garage-terms",
      label: "Terms you will hear",
      variant: "cards" as const,
      items: termLinks(["setback", "lot-coverage", "site-plan", "soil-report"]),
    },
    {
      id: "add-rv-garage-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: blogLinks(READING),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "RV Garages for Existing Homes",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "RV Garages", url: "/rv-garages" },
            { name: "Add an RV Garage", url: PATH },
          ]),
          faqPageJsonLd({
            url: PATH,
            items: PAGE_QA.map((qa) => ({ question: qa.question, shortAnswer: qa.answer })),
          }),
        ]}
      />

      <section className="page-hero" style={{ alignItems: "center", minHeight: "65vh" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HERO} srcSet={HERO_SRCSET} sizes="100vw" width={1413} height={1584} className="page-hero-bg" alt="" fetchPriority="high" />
        <div className="page-hero-overlay" style={{ background: "linear-gradient(180deg, rgba(10,12,14,0.25) 0%, rgba(10,12,14,0.55) 100%)" }} />
        <div className="container page-hero-content" style={{ textAlign: "center", maxWidth: "100%" }}>
          <h1 className="page-hero-title hero-title" style={{ textTransform: "uppercase" }}>
            Add an RV Garage to Your Arizona Home
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="add-rv-garage-answer">
            <p>
              Yes, you can add an RV garage to an existing home in Arizona if the lot has room for it and a clear way to drive in.
              Jematell Homes builds them for any home, not only the homes we build, around Phoenix, Scottsdale, Cave Creek and
              the rest of the Valley. We check your lot, draw a garage to suit the house, get the permit and build it. We are
              family owned, based in Scottsdale and licensed in Arizona, {siteConfig.contact.roc}.
            </p>
            <p>
              Want to know if one fits? Call or text{" "}
              <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">send us your address</Link> and the length and height of your RV.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="add-rv-garage-body">
            <h2>Will an RV garage fit on your lot?</h2>
            <p>
              With the house already there, part of your building allowance is spent. Cities limit how much of a lot buildings can
              cover, and your house counts toward that limit. Cities and counties also set how close a separate garage can sit to
              the property line. Here are some of those rules in three places:
            </p>
            <div className="dt-tablewrap" tabIndex={0} role="region" aria-label="Rules for a separate garage by place">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Where</th>
                    <th scope="col">What the rule says</th>
                    <th scope="col">What it means for you</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <a
                        href="https://www.maricopa.gov/DocumentCenter/View/4785/P-18---Zoning-Ordinance-PDF"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Maricopa County
                      </a>{" "}
                      land outside a city
                    </td>
                    <td>
                      A separate garage can stand in the required side or rear yard, at least 3 feet from the lot line. It cannot fill
                      more than 30% of that yard.
                    </td>
                    <td>A large lot often has a workable spot. On a corner lot, the yard along the side street is off limits.</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        href="https://www.phoenix.gov/content/dam/phoenix/pddsite/documents/planning-zoning-pz/pdd_pz_pdf_00006.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Phoenix
                      </a>
                    </td>
                    <td>
                      In most residential zones, a separate garage in the rear can be 3 feet from the side and rear lines, up to 15 feet
                      tall and 6 feet from other buildings.
                    </td>
                    <td>A garage for a tall coach often needs more than 15 feet. Ask the city where a taller one can stand.</td>
                  </tr>
                  <tr>
                    <td>
                      <a
                        href="https://content.civicplus.com/api/assets/az-surprise/3078228b-9b75-4726-a799-da90f22a1a22"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Surprise
                      </a>
                    </td>
                    <td>Single-family lots in the city&apos;s Category B may cover up to 55% of the lot if they have an RV garage.</td>
                    <td>
                      Find your lot&apos;s category before you rule a garage out. Then ask the city how tall a separate garage can be
                      there.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Phoenix&apos;s figures come from a city question sheet last revised in January 2013, so check them with the city.
              Surprise&apos;s figure comes from a set of proposed code edits, which shows it as a rule the city already had. Anywhere,
              your zoning district, a recorded easement or an HOA can be stricter. We confirm the limits for your address before
              anyone draws a full set of plans. For other towns, start with our{" "}
              <Link href="/reference-library/building-codes">building code library</Link>.
            </p>

            <h2>What to check on a lot with a house on it</h2>
            <ul>
              <li>
                <strong>The way in.</strong>{" "}Measure the side yard, the gate and the turn from the street. Look up for wires, eaves and
                branches. Your coach has to make that turn every trip.
              </li>
              <li>
                <strong>What is underground.</strong>{" "}Find the sewer line, the gas line, the septic tank, the leach field and the pool
                plumbing. Moving one can change the plan.
              </li>
              <li>
                <strong>Power.</strong>{" "}An outlet for the coach, a tall door opener and cooling all add load. An electrician needs to
                check whether your panel has room.
              </li>
              <li>
                <strong>Drainage.</strong>{" "}A new roof and a wider drive shed more water. It has to go somewhere other than the house
                or the neighbor.
              </li>
              <li>
                <strong>The ground.</strong>{" "}A loaded motorhome is far heavier than a car. A{" "}
                <Link href="/glossary/soil-report">soil report</Link> tells the engineer how to design the slab.
              </li>
              <li>
                <strong>Access for the crew.</strong>{" "}Concrete trucks need a path. A wall, a patio or landscaping may have to come out
                and go back.
              </li>
            </ul>

            <h2>Separate building or attached to the house?</h2>
            <p>
              With a house that is already built, a separate garage is usually simpler. It leaves your roof alone, and you can keep
              living at home with the work outside. Attaching one means tying a tall wall and roof into the house. The garage then
              has to meet the same setbacks the house does, and the wall between them needs fire protection. Our comparison of{" "}
              <Link href="/faq/attached-vs-detached-rv-garage-arizona">attached and detached RV garages</Link> covers both.
            </p>

            <h2>Making it look like it belongs</h2>
            <p>
              An RV door is tall, so the garage can take over the view from the street. We draw it with the house in mind: the same
              stucco and roof style, a lower roof beside the tall bay where it helps, and the door turned away from the street when
              the lot allows. See an{" "}
              <Link href="/gallery/rio-verde-rv">RV garage home we built in Rio Verde</Link>. That garage went up with the house, and
              it shows how a tall bay can sit in the design.
            </p>

            <h2>How we add an RV garage to your home</h2>
            <ol>
              <li>
                <strong>Tell us about the RV and the lot.</strong>{" "}Send the address, the length, the height with the roof units, and any
                survey or house plans you have. If you plan to buy a bigger coach, tell us that size.
              </li>
              <li>
                <strong>Check the rules.</strong>{" "}We look at zoning, easements, lot coverage and your HOA&apos;s rules.
              </li>
              <li>
                <strong>Draw it.</strong>{" "}You see where it sits, how the coach gets in and how it looks next to the house.
              </li>
              <li>
                <strong>Price it.</strong>{" "}You get an itemized cost estimate before work starts. On a cost-plus build we share the
                subcontractor bids.
              </li>
              <li>
                <strong>Permit and build.</strong>{" "}We handle the plans and the permit, then send you a written update every week.
              </li>
            </ol>
            <p>
              Still planning the house too? Our <Link href="/rv-garages">RV garages</Link> page covers door sizes, slabs and a garage
              built with a new home. For budget ranges, read{" "}
              <Link href="/faq/cost-to-build-an-rv-garage-in-arizona">what an RV garage costs in Arizona</Link>.
            </p>

            <h2>Questions about adding an RV garage</h2>
            {PAGE_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
            <p>
              Ready to find out? <Link href="/contact">Send us your address</Link> or call{" "}
              <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a>.
            </p>
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/faq/topics/rv-garages" className="dt-back" data-testid="add-rv-garage-topic-link">
              More answers about RV garages <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning your RV garage" testid="add-rv-garage-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
