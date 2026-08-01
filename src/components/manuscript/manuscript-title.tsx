import { Container } from "@/components/ui/container";

/**
 * The opening block of any institutional page (About, Companies, Governance,
 * Legal, Privacy, Terms). Per the editorial constitution: the title label is
 * the one gold mark on the page, and does not repeat — unlike the locators
 * that follow, which never use gold.
 */
export function ManuscriptTitle({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <Container>
      <div className="pt-32 md:pt-40">
        <p className="text-caption font-medium uppercase tracking-[0.2em] text-gold">
          {label}
        </p>
        <h1 className="mt-6 text-display-lg">{title}</h1>
      </div>
    </Container>
  );
}
