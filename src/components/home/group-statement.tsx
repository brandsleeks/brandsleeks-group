import { Container } from "@/components/ui/container";

export function GroupStatement() {
  return (
    <section
      data-header-theme="light"
      className="bg-inverse-background py-(--spacing-section-md) text-inverse-foreground md:py-(--spacing-section-lg)"
    >
      <Container>
        <div className="max-w-(--container-reading) border-l-2 border-gold pl-6 md:pl-10">
          <h2 className="text-display-lg">
            We combine focused execution, technology and long-term thinking
            to create companies built to last.
          </h2>
          <p className="mt-6 text-body-lg text-muted-foreground-on-inverse">
            We identify important commercial and operational problems, build
            specialised businesses around them, and operate with discipline.
          </p>
        </div>
      </Container>
    </section>
  );
}
