export function CompanyEntry({
  index,
  label,
  status,
  description,
  href,
}: {
  index: string;
  label: string;
  status: string;
  description: string;
  href?: string;
}) {
  return (
    <article className="max-w-5xl border-b border-border">
      <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-6 border-t border-border py-10 md:grid-cols-[3rem_18rem_1fr] md:gap-8 md:py-12">
        <span
          className="w-8 shrink-0 text-body-sm text-muted-foreground"
          aria-hidden="true"
        >
          {index}
        </span>

        <div>
          <h2 className="font-display text-[clamp(2.25rem,4vw,4.5rem)] leading-none tracking-[-0.02em]">{label}</h2>
          <p className="mt-2 text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {status}
          </p>
        </div>
        <div className="col-start-2 md:col-start-auto md:pt-2">
          <p className="text-body-lg text-muted-foreground-strong">
            {description}
          </p>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-body-sm font-medium text-foreground underline decoration-gold underline-offset-8 transition-colors hover:text-muted-foreground-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Visit company website
            </a>
          ) : (
            <p className="mt-6 text-body-sm text-muted-foreground">Website to follow</p>
          )}
        </div>
      </div>
    </article>
  );
}
