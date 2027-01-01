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
 * /hillside-custom-homes -- the service page for "hillside custom home builder
 * arizona" and "hillside lot custom home builder arizona" (118 showings at 19
 * to 21 with no page of its own, Search Console, October to December 2026).
 * Slope limits come from the City of Phoenix hillside page and hillside FAQ
 * (dsd_trt_pdf_00188), Paradise Valley zoning Article XXII and Scottsdale's
 * Citizen's Guide to the ESLO. Statements about the business are the site's
 * own. The page does not claim a finished hillside home: the gallery shows
 * none. No prices: this is a service page (rule 9e).
 */
const PATH = "/hillside-custom-homes";

export const metadata = pageMetadata({
  title: "Hillside Custom Home Builder in Arizona",
  description:
    "Planning a custom home on a sloped lot in the Phoenix area? See how slope limits what you can build, what to check before you buy and how we approach it.",
  canonical: PATH,
  image: "/images/spec-home.jpg",
});

const DESIGN = [
  "how-tall-can-a-custom-home-be-in-a-gated-or-hillside-community-in-arizona",
  "what-is-a-building-envelope-or-naos-easement-on-an-arizona-custom-lot",
  "lot-grading-and-drainage-keeping-water-away-from-the-house",
  "do-i-need-a-grading-or-earthwork-permit-and-swppp-before-i-break-ground-in-arizona",
];
const PLANNING = [
  "how-long-does-it-take-to-build-a-custom-home-in-arizona",
  "how-does-hoa-design-review-affect-building-a-custom-home",
  "what-is-the-biggest-house-i-can-build-on-my-lot-in-arizona",
];

const PAGE_QA = [
  {
    question: "What counts as a hillside lot in the Phoenix area?",
    answer:
      "In Phoenix and Paradise Valley, the line is a slope of 10 percent, which is 10 feet of rise over 100 feet. Scottsdale looks at both the slope and the type of land. Ask the city or town for its ruling on your parcel before you design.",
  },
  {
    question: "How much of a hillside lot can I build on?",
    answer:
      "It depends on the town and the slope. Phoenix's hillside FAQ allows a single-family lot to develop 35 percent or 20,000 square feet, whichever is less. Paradise Valley limits the ground you disturb outside the house: 60 percent of the lot at a 10 percent slope, falling to about 34 percent at 15 percent. The house and garage do not count toward that if they meet the setback and height rules.",
  },
  {
    question: "How tall can a hillside home be?",
    answer:
      "Paradise Valley limits the main building to 24 feet above the natural grade. Phoenix's hillside FAQ sets two stories and 30 feet above natural grade. An HOA can set a lower limit.",
  },
  {
    question: "Does building on a slope always cost more?",
    answer:
      "Usually, yes. A sloped lot tends to need more grading, taller foundation walls, retaining walls, drainage and a longer driveway. How much more depends on the lot, so we look at the site before we talk about a number.",
  },
  {
    question: "How long does a hillside home take?",
    answer:
      "Longer than the same house on a flat lot. Our normal allowance is 2 to 4 months for plan review and permitting, and a hillside review is an added step. Site work also takes more time before the slab or foundation goes in.",
  },
  {
    question: "Can you look at a hillside lot before I buy it?",
    answer:
      "Yes. Send us the address or parcel number. We look at slope, access, utilities and the rules on the lot. Licensed real estate agents on our team can also help you search.",
  },
  {
    question: "Who is the best hillside home builder in Arizona?",
    answer:
      "There is no official ranking. Check the license with the Arizona Registrar of Contractors, then ask each builder how they would handle grading, drainage and retaining walls on your lot. Ask who the engineers will be.",
  },
];

export default function HillsideCustomHomesPage() {
  const sections = [
    {
      id: "hillside-homes-design",
      label: "Slope, height and drainage",
      variant: "accordion" as const,
      items: faqLinks(DESIGN, { full: true }),
    },
    {
      id: "hillside-homes-planning",
      label: "Before you design",
      variant: "list" as const,
      items: faqLinks(PLANNING),
    },
    {
      id: "hillside-homes-terms",
      label: "Terms you will hear",
      variant: "cards" as const,
      items: termLinks(["naos", "site-plan", "soil-report", "stem-wall"]),
    },
    {
      id: "hillside-homes-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: guideLinks(["custom-home-design-guide-arizona", "luxury-home-construction-arizona", "choosing-a-custom-home-builder-in-arizona-complete-guide"]),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Hillside Custom Homes",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Custom Homes", url: "/custom-homes" },
            { name: "Hillside Custom Homes", url: PATH },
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
            Hillside Custom Home Builder in Arizona
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="hillside-homes-answer">
            <p>
              Jematell Homes designs and builds custom homes around Phoenix, Scottsdale, Cave Creek and the rest of the Valley, and
              we plan each one to its lot, sloped lots included. On a hillside, the slope decides how much ground you can use, how tall the house can be and what the
              site work involves. We work that out first, then draw the house to fit. We are family owned, based in Scottsdale and
              licensed in Arizona, {siteConfig.contact.roc}.
            </p>
            <p>
              Looking at a sloped lot? Call <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">send us the address</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="hillside-homes-body">
            <h2>How slope limits what you can build</h2>
            <p>Each city and town writes its own hillside rules. Here is how three of them limit a single-family home:</p>
            <div className="dt-tablewrap" tabIndex={0} role="region" aria-label="Hillside rules by town">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Where</th>
                    <th scope="col">When the rules apply</th>
                    <th scope="col">Limit on the ground</th>
                    <th scope="col">Limit on height</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <a
                        href="https://www.phoenix.gov/administration/departments/pdd/site-development/hillside-reviews.html"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Phoenix
                      </a>
                    </td>
                    <td>Slope of 10% or more</td>
                    <td>35% of the lot or 20,000 square feet, whichever is less, with up to 25% under roof</td>
                    <td>Two stories, 30 feet above natural grade</td>
                  </tr>
                  <tr>
                    <td>
                      <Link href="/reference-library/building-codes/paradise-valley-hillside-development-requirements">
                        Paradise Valley
                      </Link>
                    </td>
                    <td>Slope of 10% or more under the building pad, or land on the town&apos;s hillside map</td>
                    <td>Outside the house and garage, you may disturb 60% of the lot at a 10% slope, about 34% at 15%, less as it gets steeper</td>
                    <td>24 feet above natural grade</td>
                  </tr>
                  <tr>
                    <td>
                      <Link href="/reference-library/building-codes/scottsdale-environmentally-sensitive-lands-ordinance">
                        Scottsdale
                      </Link>
                    </td>
                    <td>Lots in the Environmentally Sensitive Lands area</td>
                    <td>Part of the lot stays natural desert, up to 80% on hillside land steeper than 25%</td>
                    <td>24 feet above natural grade in single-family districts</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Phoenix&apos;s figures come from the city&apos;s{" "}
              <a
                href="https://www.phoenix.gov/content/dam/phoenix/pddsite/documents/trt/external/dsd_trt_pdf_00188.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                hillside questions and answers
              </a>
              , dated 2005, and Scottsdale&apos;s from its{" "}
              <a
                href="https://ww2.scottsdaleaz.gov/Assets/ScottsdaleAZ/Codes+and+Ordinances/Citizens+Guide+to+ESL.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                guide to the desert ordinance
              </a>
              . Rules change, and an HOA can be stricter. Confirm the numbers for your parcel with the city before you design.
            </p>

            <h2>What to check before you buy a hillside lot</h2>
            <ul>
              <li>
                <strong>The slope under the house.</strong>{" "}A survey with contour lines tells you more than a walk across the lot.
              </li>
              <li>
                <strong>The ground.</strong>{" "}Rock and loose fill change the foundation and the digging. Get a{" "}
                <Link href="/glossary/soil-report">soil report</Link>.
              </li>
              <li>
                <strong>The driveway.</strong>{" "}It uses up ground you are allowed to disturb, and fire trucks and concrete trucks have
                to get up it.
              </li>
              <li>
                <strong>Water.</strong>{" "}Know where storm water crosses the lot today and where it will go after you build.
              </li>
              <li>
                <strong>Utilities.</strong>{" "}Trenching up a hill for power, water and sewer can be a large part of the site work.
              </li>
            </ul>

            <h2>Designing the house to follow the hill</h2>
            <p>
              The simplest way to build on a slope is often to step the house with it. Floors at two or three levels need less cutting
              and filling than one large flat pad. They also keep the roof under a height limit measured from natural grade. The view
              usually sits on the downhill side, so the main rooms and patio go there and the garage goes near the street.
            </p>
            <p>
              An engineer designs the foundation, the retaining walls and the drainage. We price them with the house, so the cost of the
              site is in front of you before we break ground. Low, clean shapes suit these lots, so a{" "}
              <Link href="/faq/what-is-desert-contemporary-architecture-and-is-it-right-for-arizona">desert contemporary</Link> design
              is a natural fit.
            </p>

            <h2>How a hillside build runs with us</h2>
            <ol>
              <li>
                <strong>Look at the lot.</strong>{" "}Slope, access, utilities, zoning and any HOA rules.
              </li>
              <li>
                <strong>Get the city&apos;s answer.</strong>{" "}Phoenix, for example, will tell you whether your lot is hillside and
                review an early concept before you file full plans.
              </li>
              <li>
                <strong>Draw to fit.</strong>{" "}The house, driveway, patio and pool all have to fit the city&apos;s or town&apos;s limits.
              </li>
              <li>
                <strong>Price it.</strong>{" "}On a cost-plus build you get an itemized cost estimate before we break
                ground, with the site work in it.
              </li>
              <li>
                <strong>Permit and build.</strong>{" "}We handle the plans and permits, and you get a written update every week.
              </li>
            </ol>
            <p>
              See <Link href="/build-on-your-lot">building on your lot</Link>,{" "}
              <Link href="/buy-a-lot-with-us">buying a lot with us</Link> and the towns{" "}
              <Link href="/where-we-build">where we build</Link>. For typical build costs, see{" "}
              <Link href="/faq/how-much-does-it-cost-to-build-a-custom-home-in-phoenix">what a custom home costs in Phoenix</Link>.
            </p>

            <h2>Questions about building on a hillside</h2>
            {PAGE_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/faq/topics/buying-land-to-build" className="dt-back" data-testid="hillside-homes-topic-link">
              More on buying land to build <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning a hillside home" testid="hillside-homes-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
