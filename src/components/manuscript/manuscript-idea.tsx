import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

/**
 * One idea within a Manuscript + Gloss page. The locator never uses gold —
 * only the page-level ManuscriptTitle does — because gold's meaning depends
 * on staying rare, and a locator repeats once per idea on the page.
 *
 * No divider is rendered here. Per the editorial constitution, dividers are
 * earned once a page holds enough ideas that a line helps segment them —
 * withheld on short pages, where they would only decorate.
 */
export function ManuscriptIdea({
  locator,
  heading,
  children,
  isFirst = false,
}: {
  locator: string;
  heading: string;
  children: ReactNode;
  isFirst?: boolean;
}) {
  return (
    <Container>
      <div
        className={`grid grid-cols-1 gap-y-4 md:grid-cols-[var(--gloss-width)_var(--container-manuscript)] md:items-start md:gap-x-(--gloss-gap) md:gap-y-0 ${
          isFirst
            ? "pt-(--spacing-section-sm)"
            : "pt-(--spacing-manuscript-idea)"
        }`}
      >
        <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {locator}
        </p>
        <div>
          <h2 className="text-display-sm">{heading}</h2>
          <div className="mt-6 text-body-lg text-muted-foreground-strong">
            {children}
          </div>
        </div>
      </div>
    </Container>
  );
}
