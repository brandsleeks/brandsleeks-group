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
        <p>This is the group&rsquo;s legal name and jurisdiction of registration.</p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Pending"
        heading="Further legal details are pending verification."
      >
        <p>
          The company number, registered office address and full legal
          notices for Brandsleeks Group Ltd have not yet been published on
          this site. They will be added once confirmed.
        </p>
      </ManuscriptIdea>
    </main>
  );
}
