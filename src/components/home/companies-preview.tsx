import Link from "next/link";
import { Container } from "@/components/ui/container";

const company = {
  index: "01",
  label: "Outbound B2B",
  status: "Name in development",
  description:
    "A specialised business helping French industrial SMEs build more consistent commercial pipelines.",
};

export function CompaniesPreview() {
  return (
    <section className="bg-background py-(--spacing-section-md) text-foreground md:py-(--spacing-section-lg)">
      <Container>
        <div className="max-w-(--container-reading)">
          <h2 className="text-display-lg">Our companies</h2>
          <p className="mt-6 text-body-lg text-muted-foreground-strong">
            Specialised businesses built around clear problems, focused
            markets and disciplined execution.
          </p>
        </div>

        <div className="mt-(--spacing-section-sm) max-w-(--container-reading) border-b border-border">
          <div className="flex gap-6 border-t border-border py-8 md:gap-10">
            <span
              className="w-8 shrink-0 text-body-sm text-muted-foreground"
              aria-hidden="true"
            >
              {company.index}
            </span>

            <div>
              <h3 className="text-display-md">{company.label}</h3>
              <p className="mt-2 text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {company.status}
              </p>
              <p className="mt-4 text-body-lg text-muted-foreground-strong">
                {company.description}
              </p>
              <Link
                href="/companies"
                className="mt-6 inline-block text-body-sm font-medium text-gold underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-gold-warm hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                View company
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
