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

        <div className="mt-(--spacing-section-sm) border-t border-b border-border">
          <div className="grid grid-cols-1 gap-6 bg-surface p-8 md:grid-cols-12 md:gap-8 md:p-10">
            <span
              className="text-caption text-muted-foreground md:col-span-1"
              aria-hidden="true"
            >
              {company.index}
            </span>

            <div className="md:col-span-4">
              <h3 className="text-2xl font-semibold">{company.label}</h3>
              <span className="mt-3 inline-block rounded-sm border border-border-strong px-2 py-1 text-caption uppercase tracking-wide text-muted-foreground">
                {company.status}
              </span>
            </div>

            <div className="md:col-span-7">
              <p className="text-body-lg text-muted-foreground-strong">
                {company.description}
              </p>
              <Link
                href="/companies"
                className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-gold underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-gold-warm hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                View company
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
