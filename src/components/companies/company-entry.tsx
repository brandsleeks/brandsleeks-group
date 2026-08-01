/**
 * Visually matches the homepage's CompaniesPreview panel exactly (same
 * tokens, same structure) but is defined independently — the homepage file
 * is not touched during this build phase. No "View company" link here,
 * since this component is used on the page that link would otherwise point
 * to.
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
    <div className="border-t border-b border-border">
      <div className="grid grid-cols-1 gap-6 bg-surface p-8 md:grid-cols-12 md:gap-8 md:p-10">
        <span
          className="text-caption text-muted-foreground md:col-span-1"
          aria-hidden="true"
        >
          {index}
        </span>

        <div className="md:col-span-4">
          <h2 className="text-2xl font-semibold">{label}</h2>
          <span className="mt-3 inline-block rounded-sm border border-border-strong px-2 py-1 text-caption uppercase tracking-wide text-muted-foreground">
            {status}
          </span>
        </div>

        <div className="md:col-span-7">
          <p className="text-body-lg text-muted-foreground-strong">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
