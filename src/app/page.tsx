import { Hero } from "@/components/home/hero";
import { GroupStatement } from "@/components/home/group-statement";
import { CompaniesPreview } from "@/components/home/companies-preview";
import { OperatingModel } from "@/components/home/operating-model";
import { ContactCta } from "@/components/home/contact-cta";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  description:
    "Brandsleeks Group Ltd builds and operates specialised businesses designed around real commercial and operational needs.",
  path: "/",
});

export default function Home() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <Hero />
      <GroupStatement />
      <CompaniesPreview />
      <OperatingModel />
      <ContactCta />
    </main>
  );
}
