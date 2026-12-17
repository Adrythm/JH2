import ContentPage from "@/views/ContentPage";
import { pageMetadata } from "@/seo/metadata";
import { contentPageMeta, contentPageJsonLd } from "@/lib/contentPageMeta";
import { JsonLd } from "@/seo/JsonLd";
import { pages } from "@/data/pages";
import { FloorPlansHub } from "@/views/FloorPlansHub";
import { FLOOR_PLAN_FACTS } from "@/data/floorPlanFacts";
import { absoluteUrl } from "@/seo/siteMeta";

export const metadata = pageMetadata(contentPageMeta({ pageKey: "floorplans" }));

/**
 * The page's main content is the in-house plan cards, each linking to its own
 * plan page (which carries FloorPlan markup). The ItemList names them in the
 * order the page shows them, smallest first, so the hub's markup points at the
 * plans the way /where-we-build's points at its towns.
 */
function planListJsonLd(): object {
  const plans = Object.values(FLOOR_PLAN_FACTS).sort((a, b) => a.sqft - b.sqft);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": absoluteUrl("/floor-plans") + "#plans",
    name: "Jematell Homes floor plans",
    numberOfItems: plans.length,
    itemListElement: plans.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: absoluteUrl(`/floor-plans/${p.planId}`),
    })),
  };
}

export default function FloorPlans() {
  const jsonLd = [...contentPageJsonLd({ pageKey: "floorplans" }), planListJsonLd()];
  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentPage pageKey="floorplans" data={pages["floorplans"]} hubSlot={<FloorPlansHub />} />
    </>
  );
}
