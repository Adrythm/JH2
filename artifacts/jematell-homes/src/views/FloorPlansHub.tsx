import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Interlink } from "@/components/Interlink";
import { SERVICE_LINKS } from "@/data/faq";
import type { LinkItem } from "@/lib/interlink";
import { faqLinks, blogLinks, termLinks } from "@/lib/servicePageLinks";

/**
 * FloorPlansHub -- the body under /floor-plans, below the plan collections.
 * Server component, rendered by app/floor-plans/page.tsx through ContentPage's
 * hubSlot. The hero headline stays exactly as it was (Tyler keeps the
 * service-page headlines).
 *
 * It answers the "floor plans" searches (what a floor plan is, how to read
 * one, the common layouts, how to choose one for an Arizona lot, whether a
 * builder's plan can be changed), then says what only this builder can: the
 * in-house plans from the 1604 to the 4103, built as drawn or adjusted to the
 * lot, partnered plans, a plan you bring, or a design from scratch. No prices
 * (rule 9): plan cost questions lead to the FAQ and to contact.
 */

function serviceItem(key: string, blurb?: string): LinkItem | null {
  const s = SERVICE_LINKS[key];
  return s ? { to: s.href, label: s.label, kind: "service", blurb } : null;
}

export function FloorPlansHub() {
  const related = [
    serviceItem("build-on-your-lot", "Already own land? We check the lot first, then fit the plan to it."),
    serviceItem("custom-homes", "Design the whole home with us from the first sketch."),
    serviceItem("spec-homes", "Move-in ready homes we build on our own plans."),
    serviceItem("casitas", "A casita or guest house beside a plan, or built into one."),
  ].filter((x): x is LinkItem => Boolean(x));

  const sections = [
    {
      id: "fp-questions",
      label: "Floor plan questions, answered in full",
      variant: "cards" as const,
      items: faqLinks([
        "open-concept-vs-split-bedroom-floor-plan-which-is-right-for-an-arizona-home",
        "how-do-you-design-a-single-level-luxury-floor-plan-in-arizona",
        "can-i-change-the-floor-plan-during-a-custom-build",
        "stock-house-plans-vs-custom-designed-plans",
        "how-big-should-a-custom-home-be-and-how-do-you-plan-the-room-program",
        "do-house-plans-need-an-engineer-or-architect-stamp",
      ]),
    },
    {
      id: "fp-related",
      label: "Other ways to build with us",
      variant: "cards" as const,
      items: related,
    },
    {
      id: "fp-deeper",
      label: "Go deeper",
      variant: "feature" as const,
      items: [
        ...blogLinks(["how-to-choose-the-right-floor-plan", "rio-verde-floor-plans-desert-living"]),
        ...termLinks(["semi-custom-home", "site-plan"]),
      ],
    },
  ];

  return (
    <>
      <section className="dt-section" style={{ paddingTop: 0 }}>
        <div className="container byol-resources-container">
          <Interlink sections={sections} title="Choosing a floor plan in Arizona" testid="floor-plans-interlink" />
          <div className="dt-back-row" style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
            <Link href="/faq" className="dt-back" data-testid="floor-plans-faq-link">
              Every question we have answered <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
