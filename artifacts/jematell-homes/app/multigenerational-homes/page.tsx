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
 * /multigenerational-homes -- the service page for "multigenerational home
 * builder arizona", "next gen homes phoenix" and "mother in law suite builder
 * phoenix" (about 1,000 showings with no page for hiring, Search Console,
 * October to December 2026). Plan facts are the plan pages' own (2045: a
 * casita attached to the house; 2997: an upstairs bonus room with a full
 * bath). The accessory unit rules are A.R.S. 9-461.18 and 11-810.01. The FAQ
 * on multigenerational homes keeps the definition and the design detail; this
 * page is for hiring. No prices: this is a service page (rule 9e).
 */
const PATH = "/multigenerational-homes";

export const metadata = pageMetadata({
  title: "Multigenerational Home Builder in Arizona",
  description:
    "Multigenerational and next-gen homes in the Phoenix area: a private suite, an attached casita or a guest house, designed for your family and your lot.",
  canonical: PATH,
  image: "/images/spec-home.jpg",
});

const DESIGN = [
  "what-is-a-multigenerational-or-next-gen-home-and-how-do-you-design-one",
  "where-should-you-place-a-casita-or-guest-suite-in-a-custom-home-layout",
  "how-do-you-cool-a-casita-or-guest-suite-separately-from-the-main-house-in-arizona",
  "how-do-you-design-an-arizona-custom-home-for-aging-in-place-or-universal-design",
];
const PLANNING = [
  "can-i-build-an-adu-or-casita-for-aging-parents-in-arizona",
  "casita-vs-guest-house-vs-adu-arizona",
  "arizona-adu-requirements",
  "can-my-hoa-block-an-adu-if-the-city-allows-it-in-arizona",
];

const PAGE_QA = [
  {
    question: "What qualifies as a multigenerational home?",
    answer:
      "A house planned for more than one adult generation to live in. In practice that means a private suite with its own bedroom and bathroom, usually a sitting area, and often its own entrance and a small kitchen.",
  },
  {
    question: "Can I have two kitchens in one house in Arizona?",
    answer:
      "Often, but a second full kitchen with its own entrance can make the suite an accessory dwelling unit, which has its own permit rules. Many families choose a kitchenette instead. We check with your city or county before we draw it.",
  },
  {
    question: "Do you add an in-law suite to an existing house?",
    answer:
      "No. We build new homes only, so we do not take on additions or garage conversions. We can plan the suite into a new home on your lot.",
  },
  {
    question: "Can my parents live with us in a 55+ community?",
    answer:
      "The question is usually the other way around: whether you can live there with them. To count as 55 and older housing under federal law, at least 80 percent of a community's occupied homes must have someone 55 or older. Each community sets its own rules beyond that, so read them before you buy a lot there.",
  },
  {
    question: "How big should the suite be?",
    answer:
      "Start with the furniture and the daily routine, not a number. A bedroom, a full bath, a closet and room for two chairs is the smallest that feels like a home. If the suite is a separate unit, city or county size limits apply.",
  },
  {
    question: "How much does a multigenerational home cost?",
    answer:
      "A second suite adds a bathroom, plumbing, cooling and often a small kitchen, so it costs more than the same size house without one. We price yours from its plans, and on a cost-plus build you get an itemized estimate before we break ground.",
  },
  {
    question: "Can the suite be rented later?",
    answer:
      "Sometimes. It depends on whether it was permitted as a separate unit, on your city or county and on your HOA. Tell us at the start if you want to keep that choice open.",
  },
];

export default function MultigenerationalHomesPage() {
  const sections = [
    {
      id: "multigen-homes-design",
      label: "Designing for two households",
      variant: "accordion" as const,
      items: faqLinks(DESIGN, { full: true }),
    },
    {
      id: "multigen-homes-planning",
      label: "Casitas, ADUs and the rules",
      variant: "list" as const,
      items: faqLinks(PLANNING),
    },
    {
      id: "multigen-homes-terms",
      label: "Terms you will hear",
      variant: "cards" as const,
      items: termLinks(["casita", "jadu", "mini-split"]),
    },
    {
      id: "multigen-homes-reading",
      label: "Go deeper",
      variant: "feature" as const,
      items: guideLinks(["custom-home-design-guide-arizona", "choosing-a-custom-home-builder-in-arizona-complete-guide"]),
    },
  ];

  return (
    <main className="page faq-page">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Multigenerational Homes",
            description: metadata.description as string,
            url: PATH,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Custom Homes", url: "/custom-homes" },
            { name: "Multigenerational Homes", url: PATH },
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
            Multigenerational Home Builder in Arizona
          </h1>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: "clamp(32px, 4vw, 56px)" }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="multigen-homes-answer">
            <p>
              Jematell Homes builds multigenerational homes in the Phoenix area, designed around your own family. That can be a private
              suite inside the house, a casita attached to it, or a guest house a few steps away, all planned together on your lot. We
              are family owned, based in Scottsdale and licensed in Arizona, {siteConfig.contact.roc}.
            </p>
            <p>
              Planning for parents, grown children or both? Call <a href={siteConfig.contact.phone.href}>{siteConfig.contact.phone.display}</a> or{" "}
              <Link href="/contact">tell us who will live there</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <div className="dt-prose" data-testid="multigen-homes-body">
            <h2>Three ways to give everyone their own space</h2>
            <div className="dt-tablewrap" tabIndex={0} role="region" aria-label="Multigenerational layouts compared">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Layout</th>
                    <th scope="col">Good for</th>
                    <th scope="col">Think about</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Suite inside the house</td>
                    <td>A parent who needs help every day</td>
                    <td>Sound between bedrooms, and a bathroom that works with a walker</td>
                  </tr>
                  <tr>
                    <td>Attached casita</td>
                    <td>Family who want their own front door but stay close</td>
                    <td>Whether an inside door connects the two</td>
                  </tr>
                  <tr>
                    <td>Detached guest house</td>
                    <td>Grown children, long visits, the most privacy</td>
                    <td>Room on the lot, a shaded path, and water, sewer and power</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Not sure which one fits? Tell us how much help each person needs now and how that may change. The layout usually follows
              from that.
            </p>

            <h2>Floor plans that already suit two households</h2>
            <ul>
              <li>
                <strong><Link href="/floor-plans/2045">The 2045 plan</Link>.</strong>{" "}A single-story home with 2 bedrooms
                and 2.5 baths. The second bedroom, with its own full bath, is a casita attached to the house.
              </li>
              <li>
                <strong><Link href="/floor-plans/2997">The 2997 plan</Link>.</strong>{" "}A two-story home. The upstairs bonus room has
                its own full bath, so it can be a guest suite or a fifth bedroom.
              </li>
              <li>
                <strong><Link href="/floor-plans/4103">The 4103 plan</Link>.</strong>{" "}Three bedrooms, each with its own bath, plus a
                bonus room and a den.
              </li>
            </ul>
            <p>
              We can build any of our <Link href="/floor-plans">fifteen plans</Link> on your lot and adjust it, or our architect can draw
              the house from scratch. See <Link href="/semi-custom-homes">semi-custom homes</Link> and{" "}
              <Link href="/design-build">design-build</Link>.
            </p>

            <h2>Plan the suite for the years ahead</h2>
            <p>These are far easier to plan in now than to add later:</p>
            <ul>
              <li>A bedroom and full bath on the ground floor, with no step at the door.</li>
              <li>Doors and halls wide enough for a walker or a wheelchair.</li>
              <li>A shower with no curb, and solid backing in the walls for grab bars.</li>
              <li>Separate cooling, so each side sets its own temperature.</li>
              <li>A closet, laundry or hallway between the suite and the other bedrooms to keep noise down.</li>
              <li>Parking and a lit, shaded path to the suite&apos;s own door.</li>
            </ul>

            <h2>What Arizona allows</h2>
            <p>
              A suite that is part of the main house is simply more rooms. Give it a kitchen and its own entrance and the city may treat
              it as an accessory dwelling unit, or ADU. State law requires{" "}
              <Link href="/reference-library/arizona-building-law/ars-9-461-18-municipal-adu-law-arizona">
                cities of more than 75,000 people
              </Link>{" "}
              and{" "}
              <Link href="/reference-library/arizona-building-law/ars-11-810-01-county-adu-law-arizona">counties</Link>{" "}to allow at least
              one attached and one detached ADU where a single-family home is allowed. The unit can be 75 percent of the main home&apos;s floor
              area or 1,000 square feet, whichever is less, and some places allow more.
            </p>
            <p>
              The law has exceptions, such as land near some airports, and it does not override HOA rules. Smaller towns, including Cave
              Creek and Carefree, write their own. On a rural lot, the well and septic system also have to be sized for everyone who will
              live there. Our page on <Link href="/casitas-and-guest-houses">casitas and guest houses</Link> lists what each city allows.
            </p>

            <h2>How we build it</h2>
            <ol>
              <li>
                <strong>We meet the family.</strong>{" "}Who lives where, what each person needs, and what you share.
              </li>
              <li>
                <strong>We check the lot.</strong>{" "}Setbacks, coverage, utilities, HOA rules and where a second entrance can go. No lot
                yet? Licensed real estate agents on our team can help you find one.
              </li>
              <li>
                <strong>We design and price it.</strong>{" "}On a cost-plus build you see an itemized cost
                estimate before we break ground. On one of our own plans we can quote a flat rate.
              </li>
              <li>
                <strong>We permit and build.</strong>{" "}Allow 2 to 4 months for plan review and permitting. During the build you get a
                written update every week, easy to pass around the family.
              </li>
            </ol>

            <h2>Where we build</h2>
            <p>
              We build in <Link href="/where-we-build/phoenix">Phoenix</Link>,{" "}
              <Link href="/where-we-build/scottsdale">Scottsdale</Link>, <Link href="/where-we-build/mesa">Mesa</Link>,{" "}
              <Link href="/where-we-build/queen-creek">Queen Creek</Link>, <Link href="/where-we-build/cave-creek">Cave Creek</Link> and{" "}
              <Link href="/where-we-build/rio-verde">Rio Verde</Link>, and in{" "}
              <Link href="/where-we-build">other towns across the Valley</Link>. If you already own land, start with{" "}
              <Link href="/build-on-your-lot">building on your lot</Link>.
            </p>

            <h2>Questions about multigenerational homes</h2>
            {PAGE_QA.map((qa) => (
              <div key={qa.question}>
                <h3>{qa.question}</h3>
                <p>{qa.answer}</p>
              </div>
            ))}
          </div>
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/faq/topics/adus-and-casitas" className="dt-back" data-testid="multigen-homes-topic-link">
              More on ADUs and casitas <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container container-narrow">
          <Interlink sections={sections} title="Planning a home for the whole family" testid="multigen-homes-interlink" />
        </div>
      </section>

      <CTA />
    </main>
  );
}
