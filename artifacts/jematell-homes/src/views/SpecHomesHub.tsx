import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Interlink } from "@/components/Interlink";
import { SERVICE_LINKS } from "@/data/faq";
import type { LinkItem } from "@/lib/interlink";
import { faqLinks, blogLinks, termLinks } from "@/lib/servicePageLinks";

/**
 * SpecHomesHub -- related resource links under /spec-homes, below the Casa Grande homes.
 * Server component, rendered by app/spec-homes/page.tsx.
 */

function serviceItem(key: string, blurb?: string): LinkItem | null {
  const s = SERVICE_LINKS[key];
  return s ? { to: s.href, label: s.label, kind: "service", blurb } : null;
}

export function SpecHomesHub() {
  const related = [
    serviceItem("floor-plans", "Build one of our plans on a lot you choose, adjusted to how you live."),
    serviceItem("custom-homes", "Design the whole home with us from the first sketch."),
    serviceItem("build-on-your-lot", "Already own land? We check the lot first, then build."),
    serviceItem("where-we-build/casa-grande", "Where our current spec homes are going up."),
  ].filter((x): x is LinkItem => Boolean(x));

  const sections = [
    {
      id: "sh-questions",
      label: "Spec home questions, answered in full",
      variant: "cards" as const,
      items: faqLinks([
        "spec-home-vs-custom-home",
        "are-spec-homes-good-quality",
        "how-are-spec-homes-built-in-arizona",
        "move-in-ready-vs-building-custom-arizona",
        "new-home-builder-warranty-arizona",
      ]),
    },
    {
      id: "sh-related",
      label: "Other ways to build with us",
      variant: "cards" as const,
      items: related,
    },
    {
      id: "sh-deeper",
      label: "Go deeper",
      variant: "feature" as const,
      items: [
        ...blogLinks([
          "spec-homes-in-arizona-what-to-look-for-before-you-sign",
          "spec-home-vs-custom-home-vs-semi-custom-finding-your-perfect-fit-in-arizona",
          "spec-homes-explained-benefits-drawbacks-and-what-to-expect-in-phoenix-and-scottsdale",
        ]),
        ...termLinks(["spec-home"]),
      ],
    },
  ];

  return (
    <section className="dt-section">
      <div className="container byol-resources-container">
        <Interlink sections={sections} title="Buying a spec home in Arizona" testid="spec-homes-interlink" />
        <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
          <Link href="/faq" className="dt-back" data-testid="spec-homes-faq-link">
            Every question we have answered <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
