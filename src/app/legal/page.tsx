import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { ManuscriptIdea } from "@/components/manuscript/manuscript-idea";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Legal",
  description:
    "Legal information for Brandsleeks Group Ltd, a company registered in the United Kingdom.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <ManuscriptTitle label="Legal" title="Legal information" />

      <ManuscriptIdea
        locator="Entity"
        heading="Brandsleeks Group Ltd is registered in the United Kingdom."
        isFirst
      >
        <p>UK company registration number (Companies House): 16802435.</p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Pending"
        heading="Further legal details are pending verification."
      >
        <p>
          The registered office address and full legal
          notices for Brandsleeks Group Ltd have not yet been published on
          this site. They will be added once confirmed.
        </p>
      </ManuscriptIdea>
    </main>
  );
}
