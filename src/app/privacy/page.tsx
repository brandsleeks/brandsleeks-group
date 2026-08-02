import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { ManuscriptIdea } from "@/components/manuscript/manuscript-idea";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy",
  description:
    "Privacy policy for the Brandsleeks Group Ltd website, covering server logs and contact form submissions.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main-content" className="bg-background text-foreground">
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
        heading="Standard technical server logs may be processed by the hosting and email-delivery providers."
      >
        <p>
          This can include information such as IP address, browser type and
          request timestamps, generated automatically by any website&rsquo;s
          hosting and email infrastructure.
        </p>
      </ManuscriptIdea>

      <ManuscriptIdea
        locator="Contact form"
        heading="Contact form submissions are used only to review and respond to your enquiry."
      >
        <p>
          Messages are transmitted through Resend, our email-delivery
          provider, and sent directly to our team. This website does not
          intentionally store submissions in a database. If you have
          questions about how your enquiry was handled, contact{" "}
          <a
            href="mailto:contact@brandsleeks.com"
            className="underline underline-offset-4 hover:text-foreground"
          >
            contact@brandsleeks.com
          </a>
          .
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
