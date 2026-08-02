import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="min-h-[100svh] bg-background pb-24 pt-40 md:min-h-0 md:pb-32 md:pt-48">
      <Container>
        <div className="max-w-(--container-reading) border-l-2 border-gold pl-6 md:pl-10">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-gold">
            Brandsleeks Group Ltd
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.25rem,4vw+1.75rem,var(--text-display-xl))] font-medium leading-[1.1] tracking-[-0.01em]">
            Building companies.
            <br />
            Solving real problems.
          </h1>

          <p className="mt-6 text-body-lg text-muted-foreground-strong">
            Brandsleeks Group Ltd builds and operates specialised businesses
            designed around real commercial and operational needs.
          </p>

          <div className="mt-10">
            <Link
              href="/companies"
              className="text-body-sm font-medium text-gold underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-gold-warm hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Explore our companies
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
