import Link from "next/link";
import { Container } from "@/components/ui/container";

export function ContactCta() {
  return (
    <section className="viewport-section bg-inverse-background py-(--spacing-section-md) text-inverse-foreground md:py-(--spacing-section-lg)">
      <Container>
        <div className="grid gap-12 md:grid-cols-[12rem_1fr] md:gap-16">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-on-inverse">
            Contact
          </p>
          <div className="max-w-(--container-reading)">
            <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-[1.05] tracking-[-0.02em]">
              A considered conversation begins here.
            </h2>
            <p className="mt-8 max-w-xl text-body-lg text-muted-foreground-on-inverse">
              Brandsleeks Group welcomes enquiries concerning partnerships,
              opportunities and the businesses it owns.
            </p>
            <Link
              href="/contact"
              className="mt-10 inline-block text-body-sm font-medium text-inverse-foreground underline decoration-gold-warm underline-offset-8 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-muted-foreground-on-inverse focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-inverse-foreground"
            >
              Contact the group
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
