import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { ManuscriptIdea } from "@/components/manuscript/manuscript-idea";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Brandsleeks Group Ltd is a UK holding company that creates and owns specialised businesses, each operated independently under its own name and management.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <ManuscriptTitle label="About" title="Brandsleeks Group Ltd" />

      <ManuscriptIdea
        locator="Structure"
        heading="Brandsleeks Group Ltd is a UK holding company."
        isFirst
      >
        <p>It does not trade directly.</p>
        <p className="mt-4">
          It creates and owns specialised businesses. Each has its own name,
          customers and management. The group remains its owner.
        </p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Discipline"
        heading="The group is selective about the problems it builds around."
      >
        <p>
          It looks for problems that are commercial or operational, specific
          enough to solve directly, and large enough for a business of its
          own.
        </p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Stewardship"
        heading="The group does not set a timeline for owning a business, or a point at which it expects to sell one."
      >
        <p>Day-to-day decisions stay with each business&rsquo;s management.</p>
      </ManuscriptIdea>
    </main>
  );
}
