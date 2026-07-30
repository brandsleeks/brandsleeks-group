import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-background pb-20 pt-28 md:pt-32">
      <Image
        src="/brand/mark-white.svg"
        alt=""
        aria-hidden="true"
        width={720}
        height={720}
        className="pointer-events-none absolute right-[-22%] top-1/2 hidden w-[420px] -translate-y-1/2 opacity-[0.05] select-none sm:right-[-16%] sm:block md:w-[560px] lg:right-[-10%] lg:w-[680px]"
        priority
      />

      <Container className="relative z-10">
        <div className="max-w-(--container-reading)">
          <p
            className="animate-fade-up text-caption font-medium uppercase tracking-[0.2em] text-gold"
            style={{ animationDelay: "0ms" }}
          >
            Brandsleeks Group Ltd
          </p>

          <h1
            className="animate-fade-up mt-6 font-display text-[clamp(2.25rem,4vw+1.75rem,var(--text-display-xl))] font-medium leading-[1.1] tracking-[-0.01em]"
            style={{ animationDelay: "80ms" }}
          >
            Building companies.
            <br />
            Solving real problems.
          </h1>

          <p
            className="animate-fade-up mt-6 text-body-lg text-muted-foreground-strong"
            style={{ animationDelay: "160ms" }}
          >
            Brandsleeks Group Ltd builds and operates specialised businesses
            designed around real commercial and operational needs.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              href="/companies"
              className="rounded-sm bg-gold px-8 py-3 text-center text-caption font-medium uppercase tracking-[0.12em] text-background transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:bg-gold-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore our companies
            </Link>
            <Link
              href="/about"
              className="rounded-sm border border-border-strong px-8 py-3 text-center text-body-sm font-medium text-foreground transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              About the group
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
