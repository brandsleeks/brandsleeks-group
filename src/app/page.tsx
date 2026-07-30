import { Hero } from "@/components/home/hero";
import { GroupStatement } from "@/components/home/group-statement";
import { CompaniesPreview } from "@/components/home/companies-preview";
import { OperatingModel } from "@/components/home/operating-model";
import { ContactCta } from "@/components/home/contact-cta";

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <GroupStatement />
      <CompaniesPreview />
      <OperatingModel />
      <ContactCta />
    </main>
  );
}
