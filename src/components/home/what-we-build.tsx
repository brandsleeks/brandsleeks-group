import { Container } from "@/components/ui/container";

const capabilities = [
  {
    index: "01",
    title: "Commercial systems",
    description:
      "Focused businesses that help organisations create reliable routes to market and stronger commercial execution.",
  },
  {
    index: "02",
    title: "AI-enabled operations",
    description:
      "Practical automation designed to remove repetitive work and improve how specialised teams operate.",
  },
  {
    index: "03",
    title: "Specialised digital businesses",
    description:
      "Independent companies built around a defined market, a clear problem and a durable operating model.",
  },
];

export function WhatWeBuild() {
  return (
    <section className="viewport-section bg-inverse-background py-(--spacing-section-md) text-inverse-foreground md:py-(--spacing-section-lg)">
      <Container>
        <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-on-inverse">
          What we build
        </p>
        <h2 className="mt-6 max-w-(--container-reading) text-display-lg">
          Focused companies for practical, valuable problems.
        </h2>

        <div className="mt-(--spacing-section-sm) grid gap-px bg-border md:grid-cols-3">
          {capabilities.map((capability) => (
            <article key={capability.index} className="bg-inverse-background py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <span className="text-caption text-muted-foreground-on-inverse" aria-hidden="true">
                {capability.index}
              </span>
              <h3 className="mt-5 text-display-sm">{capability.title}</h3>
              <p className="mt-4 text-body text-muted-foreground-on-inverse">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
