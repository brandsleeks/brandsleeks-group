import Link from "next/link";
import { Container } from "@/components/ui/container";

export function ContactCta() {
  return (
    <section className="bg-inverse-background py-(--spacing-section-md) text-inverse-foreground md:py-(--spacing-section-lg)">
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
            className="mt-10 inline-block text-body-sm font-medium text-inverse-foreground underline underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-muted-foreground-on-inverse focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse-foreground"
          >
            Contact the group
          </Link>
        </div>
      </Container>
    </section>
  );
}
