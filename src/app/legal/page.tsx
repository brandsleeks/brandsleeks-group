import type { Metadata } from "next";
import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { ManuscriptIdea } from "@/components/manuscript/manuscript-idea";

export const metadata: Metadata = {
  title: "Legal | Brandsleeks Group Ltd",
  description: "Legal information for Brandsleeks Group Ltd.",
  alternates: {
    canonical: "/legal",
  },
};

export default function LegalPage() {
  return (
    <main className="bg-background text-foreground">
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
