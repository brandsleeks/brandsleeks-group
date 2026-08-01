import type { Metadata } from "next";
import { ManuscriptTitle } from "@/components/manuscript/manuscript-title";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact | Brandsleeks Group Ltd",
  description: "For partnerships, opportunities or general enquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <ManuscriptTitle label="Contact" title="Contact Brandsleeks Group" />

      <Container>
        <div className="max-w-(--container-manuscript) pt-(--spacing-section-sm) pb-(--spacing-section-sm) md:pb-(--spacing-section-md)">
          <p className="text-body-lg text-muted-foreground-strong">
            For partnerships, opportunities or general enquiries.
          </p>

          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
