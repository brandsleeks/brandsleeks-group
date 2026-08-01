import type { Metadata } from "next";
import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { Container } from "@/components/ui/container";
import { CompanyEntry } from "@/components/companies/company-entry";

export const metadata: Metadata = {
  title: "Companies | Brandsleeks Group Ltd",
  description:
    "Specialised businesses built around clear problems, focused markets and disciplined execution.",
  alternates: {
    canonical: "/companies",
  },
};

export default function CompaniesPage() {
  return (
    <main className="bg-background text-foreground">
      <ManuscriptTitle label="Companies" title="Our companies" />

      <Container>
        <div className="max-w-(--container-manuscript) pt-(--spacing-section-sm)">
          <p className="text-body-lg text-muted-foreground-strong">
            Specialised businesses built around clear problems, focused
            markets and disciplined execution.
          </p>
        </div>
      </Container>

      <Container>
        <div className="mt-(--spacing-section-sm) pb-(--spacing-section-sm)">
          <CompanyEntry
            index="01"
            label="Outbound B2B"
            status="Name in development"
            description="A specialised business helping French industrial SMEs build more consistent commercial pipelines."
          />
        </div>
      </Container>
    </main>
  );
}
