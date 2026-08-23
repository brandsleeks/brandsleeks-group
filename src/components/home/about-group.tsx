import Link from "next/link";
import { Container } from "@/components/ui/container";

export function AboutGroup() {
  return (
    <section className="viewport-section bg-background py-(--spacing-section-md) text-foreground md:py-(--spacing-section-lg)">
      <Container>
        <div className="grid gap-10 md:grid-cols-[12rem_1fr] md:gap-16">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-strong">
            About the group
          </p>
          <div className="max-w-(--container-reading)">
            <h2 className="text-display-lg">
              A UK holding company with an operator&apos;s mindset.
            </h2>
            <p className="mt-6 text-body-lg text-muted-foreground-strong">
              Brandsleeks Group Ltd creates, owns and supports specialised
              businesses. Each company has a distinct market and proposition;
              the group provides long-term direction, technology and operating
              discipline.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block text-body-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              About Brandsleeks Group
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
