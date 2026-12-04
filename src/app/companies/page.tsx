import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { Container } from "@/components/ui/container";
import { CompanyEntry } from "@/components/companies/company-entry";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Companies",
  description:
    "Specialised businesses built around clear problems, focused markets and disciplined execution.",
  path: "/companies",
});

export default function CompaniesPage() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <ManuscriptTitle label="Companies" title="Our brands and activities" />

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
            label="ORDIRIX"
            status="Active"
            description="A brand operated by Brandsleeks Group Ltd. Outbound systems for French industrial SMEs that need a more consistent flow of qualified commercial conversations."
            href="https://ordirix.fr"
          />
          <CompanyEntry
            index="02"
            label="HYPETELL"
            status="Coming soon"
            description="An AI-powered business being developed for French local companies and independent operators."
          />
        </div>
      </Container>
    </main>
  );
}
