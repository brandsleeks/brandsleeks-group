import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main id="main-content" className="bg-background text-foreground">
      <Container>
        <div className="max-w-(--container-manuscript) pb-(--spacing-section-lg) pt-32 md:pt-40">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-gold">
            404
          </p>
          <h1 className="mt-6 text-display-lg">This page does not exist.</h1>
          <p className="mt-6 text-body-lg text-muted-foreground-strong">
            The page you were looking for could not be found.
          </p>
          <Link
            href="/"
            className="mt-10 inline-block rounded-sm border border-border-strong px-8 py-3 text-body-sm font-medium text-foreground transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Return home
          </Link>
        </div>
      </Container>
    </main>
  );
}
