import Link from "next/link";
import { Container } from "@/components/ui/container";

export function ContactCta() {
  return (
    <section
      data-header-theme="light"
      className="bg-inverse-background py-(--spacing-section-md) text-inverse-foreground md:py-(--spacing-section-lg)"
    >
      <Container>
        <div className="max-w-(--container-reading) border-l-2 border-gold pl-6 md:pl-10">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-on-inverse">
            Contact
          </p>
          <h2 className="mt-6 text-display-lg">
            Let’s start a conversation.
          </h2>
          <p className="mt-6 text-body-lg text-muted-foreground-on-inverse">
            For partnerships, opportunities or general enquiries, contact
            Brandsleeks Group.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-block rounded-sm bg-gold px-8 py-3 text-center text-caption font-medium uppercase tracking-[0.12em] text-background transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:bg-gold-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-foreground"
          >
            Contact the group
          </Link>
        </div>
      </Container>
    </section>
  );
}
