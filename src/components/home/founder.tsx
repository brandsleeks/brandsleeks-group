import { Container } from "@/components/ui/container";

export function Founder() {
  return (
    <section className="viewport-section bg-background py-(--spacing-section-md) text-foreground md:py-(--spacing-section-lg)">
      <Container>
        <div className="border-t border-border pt-(--spacing-section-sm) md:grid md:grid-cols-[12rem_1fr] md:gap-16">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-strong">
            Founder
          </p>
          <div className="mt-6 max-w-(--container-reading) md:mt-0">
            <h2 className="text-display-md">Issiaga Thiam</h2>
            <p className="mt-4 text-body-lg text-muted-foreground-strong">
              Founder and director of Brandsleeks Group Ltd, responsible for
              the group&apos;s direction and the development of its companies.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
