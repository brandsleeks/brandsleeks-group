import Link from "next/link";
import { Container } from "@/components/ui/container";

const companies = [
  {
    index: "01",
    label: "ORDIRIX",
    status: "Active",
    description:
      "A brand operated by Brandsleeks Group Ltd. Outbound systems for French industrial SMEs that need a more consistent flow of qualified commercial conversations.",
    href: "https://ordirix.fr",
  },
  {
    index: "02",
    label: "HYPETELL",
    status: "Coming soon",
    description:
      "An AI-powered business being developed for French local companies and independent operators.",
    href: null,
  },
];

export function CompaniesPreview() {
  return (
    <section className="viewport-section bg-background py-(--spacing-section-md) text-foreground md:py-(--spacing-section-lg)">
      <Container>
        <div className="max-w-(--container-reading)">
          <h2 className="text-display-lg">Our brands and activities</h2>
          <p className="mt-6 text-body-lg text-muted-foreground-strong">
            Specialised businesses built around clear problems, focused
            markets and disciplined execution.
          </p>
        </div>

        <div className="mt-(--spacing-section-sm) border-b border-border">
          {companies.map((company) => (
            <article key={company.label} className="group grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-6 border-t border-border py-10 md:grid-cols-[3rem_18rem_1fr_auto] md:items-start md:gap-8 md:py-12">
            <span
              className="text-body-sm text-muted-foreground"
              aria-hidden="true"
            >
              {company.index}
            </span>

            <div>
              <h3 className="font-display text-[clamp(2.25rem,4vw,4.5rem)] leading-none tracking-[-0.02em]">{company.label}</h3>
              <p className="mt-2 text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {company.status}
              </p>
            </div>

            <p className="col-start-2 text-body-lg text-muted-foreground-strong md:col-start-auto md:max-w-md md:pt-2">
              {company.description}
            </p>

            {company.href ? (
              <Link
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${company.label}`}
                className="col-start-2 text-body-sm font-medium text-foreground underline decoration-gold underline-offset-8 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-muted-foreground-strong md:col-start-auto md:justify-self-end md:pt-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Visit website
              </Link>
            ) : (
              <span className="col-start-2 text-body-sm text-muted-foreground md:col-start-auto md:justify-self-end md:pt-3">
                Website to follow
              </span>
            )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
