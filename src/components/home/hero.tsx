import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="viewport-section flex min-h-[100svh] flex-col bg-background pb-16 pt-32 md:pb-24 md:pt-36">
      <Container>
        <div className="mt-[8vh] grid gap-16 md:mt-[12vh] md:grid-cols-[minmax(0,1fr)_17rem] md:items-end md:gap-24">
          <div className="max-w-(--container-reading)">
            <div className="h-[2px] w-12 bg-gold" aria-hidden="true" />

            <p className="mt-6 text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-strong">
              Brandsleeks Group Ltd
            </p>

            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.75rem,5vw+1rem,5.75rem)] font-medium leading-[1.02] tracking-[-0.025em]">
              We build and operate specialised businesses.
            </h1>

            <p className="mt-8 max-w-2xl text-body-lg text-muted-foreground-strong">
              Brandsleeks Group Ltd is the home of focused companies built to
              solve clear commercial and operational problems.
            </p>

            <div className="mt-10">
              <Link
                href="/companies"
                className="text-body-sm font-medium text-foreground underline decoration-gold underline-offset-8 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-muted-foreground-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Explore the group
              </Link>
            </div>
          </div>

          <dl className="border-t border-border text-body-sm">
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-4">
              <dt className="text-muted-foreground">Structure</dt>
              <dd>UK holding company</dd>
            </div>
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-4">
              <dt className="text-muted-foreground">Focus</dt>
              <dd>Specialised businesses</dd>
            </div>
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-4">
              <dt className="text-muted-foreground">Approach</dt>
              <dd>Build, own and support</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
