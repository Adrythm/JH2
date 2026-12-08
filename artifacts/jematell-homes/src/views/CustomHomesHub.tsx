import { CustomHomeTopics } from "@/components/CustomHomeTopics";
import { locations } from "@/config/siteConfig";
import { SERVICE_LINKS } from "@/data/faq";
import type { LinkItem } from "@/lib/interlink";
import { faqLinks, guideLinks, blogLinks } from "@/lib/servicePageLinks";

/** Resolve real resource content on the server; only topic selection hydrates. */
const CONTRACT = [
  "cost-plus-vs-fixed-price-home-contract",
  "budgeting-a-custom-home",
  "can-a-home-builder-raise-the-price-after-you-sign-in-arizona",
  "how-are-builder-allowance-overages-billed-on-a-cost-plus-vs-fixed-price-contract",
  "land-and-construction-loan-arizona",
  "construction-loan-requirements-arizona",
];
const PROCESS = [
  "how-does-the-custom-home-building-process-work",
  "what-are-the-steps-to-building-a-custom-home-in-arizona",
  "how-long-does-it-take-to-build-a-custom-home-in-arizona",
  "how-do-finish-selections-work-in-a-custom-home",
  "how-important-is-communication-with-your-builder-during-a-custom-build",
  "how-do-builders-handle-warranty-callbacks-and-the-one-year-walkthrough",
];

function serviceItem(key: string, blurb?: string): LinkItem | null {
  const s = SERVICE_LINKS[key];
  return s ? { to: s.href, label: s.label, kind: "service", blurb } : null;
}

export function CustomHomesHub() {
  const cityItems = locations
    .map((l) => serviceItem(`where-we-build/${l.slug}`))
    .filter((x): x is LinkItem => Boolean(x));
  const related = [
    serviceItem("build-on-your-lot", "Own a lot, or about to buy one? We start with what the land allows."),
    serviceItem("spec-homes", "A finished or in-progress home you can buy without designing from scratch."),
    serviceItem("floor-plans", "Our in-house plans, a faster start for a simpler custom home."),
    { to: "/casitas-and-guest-houses", label: "Casitas and Guest Houses", kind: "service", blurb: "A guest house or rentable casita, alone or with the main home." } as LinkItem,
    serviceItem("financing", "How a construction loan works with us."),
    serviceItem("warranty"),
  ].filter((x): x is LinkItem => Boolean(x));

  const sections = [
    {
      id: "ch-contract",
      label: "Contracts, budget and loans",
      items: faqLinks(CONTRACT),
    },
    {
      id: "ch-process",
      label: "How a build runs",
      items: faqLinks(PROCESS, { full: true }),
    },
    {
      id: "ch-related",
      label: "Other ways to build with us",
      items: related,
    },
    {
      id: "ch-cities",
      label: "Where we build",
      items: cityItems,
    },
    {
      id: "ch-deeper",
      label: "Go deeper",
      items: [
        ...guideLinks(["how-to-build-a-custom-home-in-arizona"]),
        ...blogLinks([
          "choosing-the-best-home-builder-in-scottsdale-key-considerations-for-2026",
          "questions-to-ask-custom-home-builder-arizona",
          "rio-verde-vs-scottsdale-custom-home",
        ]),
      ],
    },
  ];

  return <CustomHomeTopics topics={sections.filter((section) => section.items.length > 0)} />;
}
