import Image from "next/image";

const HERO_SENTENCE =
  "Brandsleeks Group Ltd builds and operates specialised businesses designed around real commercial and operational needs.";

const paletteSwatches = [
  { name: "Deep Black", hex: "#0B0B0D", className: "bg-(--color-deep-black)" },
  { name: "Charcoal", hex: "#1A1A1F", className: "bg-(--color-charcoal)" },
  {
    name: "Champagne Gold",
    hex: "#C9A56B",
    className: "bg-(--color-champagne-gold)",
  },
  { name: "Warm Gold", hex: "#A88743", className: "bg-(--color-warm-gold)" },
  { name: "Off White", hex: "#F5F5F3", className: "bg-(--color-off-white)" },
  { name: "Stone Gray", hex: "#8A8F98", className: "bg-(--color-stone-gray)" },
];

const displaySpecimens = [
  { label: "Display 2XL", sizeLabel: "72 / 1.05", className: "text-display-2xl" },
  { label: "Display XL", sizeLabel: "56 / 1.1", className: "text-display-xl" },
  { label: "Display LG", sizeLabel: "40 / 1.15", className: "text-display-lg" },
  { label: "Display MD", sizeLabel: "32 / 1.25", className: "text-display-md" },
];

const bodySpecimens = [
  { label: "Body LG", sizeLabel: "18 / 1.6", className: "text-body-lg" },
  { label: "Body", sizeLabel: "16 / 1.6", className: "text-body" },
  { label: "Body SM", sizeLabel: "14 / 1.5", className: "text-body-sm" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-(--container-content) flex-col gap-(--spacing-section-md) px-6 py-(--spacing-section-lg) sm:px-10">
        {/* Logo */}
        <section>
          <Image
            src="/brand/logo-horizontal-dark.svg"
            alt="Brandsleeks Group"
            width={350}
            height={80}
            className="h-auto w-full max-w-[350px]"
            priority
          />
        </section>

        {/* Display heading + approved sentence */}
        <section className="flex flex-col gap-6">
          <h1 className="text-display-xl max-w-(--container-reading)">
            Building companies. Solving real problems.
          </h1>
          <p className="text-body-lg max-w-(--container-reading) text-muted-foreground-strong">
            {HERO_SENTENCE}
          </p>
        </section>

        {/* Typography specimens */}
        <section className="flex flex-col gap-8 border-t border-border pt-(--spacing-section-sm)">
          <h2 className="text-caption uppercase tracking-[0.14em] text-muted-foreground">
            Typography
          </h2>
          <div className="flex flex-col gap-6">
            {displaySpecimens.map((item) => (
              <div
                key={item.label}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-4"
              >
                <span className={item.className}>Aa</span>
                <span className="text-caption whitespace-nowrap text-muted-foreground">
                  {item.label} — {item.sizeLabel}
                </span>
              </div>
            ))}
            {bodySpecimens.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 border-b border-border pb-4"
              >
                <p className={`${item.className} max-w-(--container-reading)`}>
                  {HERO_SENTENCE}
                </p>
                <span className="text-caption text-muted-foreground">
                  {item.label} — {item.sizeLabel}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Palette */}
        <section className="flex flex-col gap-6 border-t border-border pt-(--spacing-section-sm)">
          <h2 className="text-caption uppercase tracking-[0.14em] text-muted-foreground">
            Palette
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {paletteSwatches.map((swatch) => (
              <div key={swatch.name} className="flex flex-col gap-3">
                <div
                  className={`h-20 rounded-md border border-border-strong ${swatch.className}`}
                />
                <div className="text-body-sm">{swatch.name}</div>
                <div className="text-caption text-muted-foreground">
                  {swatch.hex}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Button states */}
        <section className="flex flex-col gap-6 border-t border-border pt-(--spacing-section-sm)">
          <h2 className="text-caption uppercase tracking-[0.14em] text-muted-foreground">
            Button states
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="rounded-sm bg-gold px-8 py-3 text-caption font-medium uppercase tracking-[0.12em] text-background transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:bg-gold-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Primary action
            </button>
            <button
              type="button"
              className="rounded-sm border border-border-strong bg-transparent px-5 py-2.5 text-body-sm font-medium text-foreground transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Secondary action
            </button>
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-sm bg-gold px-8 py-3 text-caption font-medium uppercase tracking-[0.12em] text-background opacity-40"
            >
              Disabled
            </button>
          </div>
        </section>

        {/* Surfaces & borders */}
        <section className="flex flex-col gap-6 border-t border-border pt-(--spacing-section-sm) pb-(--spacing-section-sm)">
          <h2 className="text-caption uppercase tracking-[0.14em] text-muted-foreground">
            Surfaces &amp; borders
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border border-border bg-background p-6 text-body-sm">
              Background
              <span className="mt-1 block text-caption text-muted-foreground">
                hairline border
              </span>
            </div>
            <div className="rounded-md border border-border-strong bg-surface p-6 text-body-sm text-surface-foreground">
              Surface
              <span className="mt-1 block text-caption text-muted-foreground">
                border-strong
              </span>
            </div>
            <div className="rounded-md border border-border-strong bg-inverse-background p-6 text-body-sm text-inverse-foreground">
              Inverse
              <span className="mt-1 block text-caption text-inverse-foreground/70">
                off-white section
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
