import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Brandsleeks Group Ltd for partnerships, opportunities or general enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <ManuscriptTitle label="Contact" title="Contact Brandsleeks Group" />

      <Container>
        <div className="grid gap-14 pb-(--spacing-section-sm) pt-(--spacing-section-sm) md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-24 md:pb-(--spacing-section-md)">
          <aside className="md:sticky md:top-32 md:self-start">
            <div className="h-[2px] w-12 bg-gold" aria-hidden="true" />
            <p className="mt-8 text-display-sm">A direct line to the group.</p>
            <p className="mt-5 text-body text-muted-foreground-strong">
              For partnerships, opportunities or enquiries concerning a
              Brandsleeks Group company.
            </p>
            <dl className="mt-10 border-t border-border text-body-sm">
              <div className="border-b border-border py-4">
                <dt className="text-caption uppercase tracking-[0.18em] text-muted-foreground">Response</dt>
                <dd className="mt-2 text-foreground">Handled directly by the group</dd>
              </div>
              <div className="border-b border-border py-4">
                <dt className="text-caption uppercase tracking-[0.18em] text-muted-foreground">Email</dt>
                <dd className="mt-2">
                  <a className="underline underline-offset-4 hover:text-muted-foreground-strong" href="mailto:contact@brandsleeks.com">
                    contact@brandsleeks.com
                  </a>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="border-t-2 border-gold bg-surface px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12">
            <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Enquiry form
            </p>
            <h2 className="mt-5 text-display-md">Write to Brandsleeks Group.</h2>
            <p className="mt-4 max-w-xl text-body text-muted-foreground-strong">
              Provide enough context for the enquiry to be directed properly.
            </p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
