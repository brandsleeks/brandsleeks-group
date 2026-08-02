/**
 * Matches the homepage CompaniesPreview's list-row treatment (same index
 * column, same hairline dividers as the Operating Model list) but is
 * defined independently — the homepage file is not touched during this
 * build phase. No "View company" link here, since this component is used
 * on the page that link would otherwise point to.
 */
export function CompanyEntry({
  index,
  label,
  status,
  description,
}: {
  index: string;
  label: string;
  status: string;
  description: string;
}) {
  return (
    <div className="max-w-(--container-reading) border-b border-border">
      <div className="flex gap-6 border-t border-border py-8 md:gap-10">
        <span
          className="w-8 shrink-0 text-body-sm text-muted-foreground"
          aria-hidden="true"
        >
          {index}
        </span>

        <div>
          <h2 className="text-display-md">{label}</h2>
          <p className="mt-2 text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {status}
          </p>
          <p className="mt-4 text-body-lg text-muted-foreground-strong">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
