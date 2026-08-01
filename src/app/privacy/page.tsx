import type { Metadata } from "next";
import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { ManuscriptIdea } from "@/components/manuscript/manuscript-idea";

export const metadata: Metadata = {
  title: "Privacy | Brandsleeks Group Ltd",
  description: "Privacy policy for the Brandsleeks Group Ltd website.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-background text-foreground">
      <ManuscriptTitle label="Privacy" title="Privacy policy" />

      <ManuscriptIdea
        locator="Tracking"
        heading="No analytics or tracking has been intentionally configured on this website."
        isFirst
      >
        <p>
          This site does not use cookies, analytics scripts or advertising
          trackers at this time.
        </p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Server logs"
        heading="Standard technical server logs may be processed by the hosting provider."
      >
        <p>
          This can include information such as IP address, browser type and
          request timestamps, generated automatically by any website&rsquo;s
          hosting infrastructure.
        </p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Contact form"
        heading="The contact form on this website is not yet active."
      >
        <p>
          Messages submitted through it are not currently received or
          stored.
        </p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Review"
        heading="This policy has not yet received professional legal review."
      >
        <p>
          It will be updated, and reviewed by qualified counsel, before
          analytics, cookies or active data collection are introduced.
        </p>
      </ManuscriptIdea>
    </main>
  );
}
