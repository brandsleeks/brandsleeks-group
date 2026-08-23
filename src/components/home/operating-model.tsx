import { Container } from "@/components/ui/container";

const principles = [
  {
    number: "01",
    title: "Identify meaningful problems.",
    description:
      "We begin with important commercial or operational problems that deserve dedicated solutions.",
  },
  {
    number: "02",
    title: "Build specialised businesses.",
    description:
      "Each company exists to solve one category of problems exceptionally well.",
  },
  {
    number: "03",
    title: "Operate for the long term.",
    description:
      "We prioritise durable execution, disciplined growth and continuous improvement over short-term expansion.",
  },
];

export function OperatingModel() {
  return (
    <section className="bg-background py-(--spacing-section-md) text-foreground md:py-(--spacing-section-lg)">
      <Container>
        <div className="max-w-(--container-reading)">
          <p className="text-caption font-medium uppercase tracking-[0.2em] text-muted-foreground-strong">
            Operating model
          </p>
          <h2 className="mt-6 text-display-lg">
            A disciplined approach to building specialised businesses.
          </h2>
          <p className="mt-6 text-body-lg text-muted-foreground-strong">
            Every company within the group is created around a clearly
            identified problem, focused execution and long-term operational
            discipline.
          </p>
        </div>

        <ol
          role="list"
          className="mt-(--spacing-section-sm) max-w-(--container-reading) list-none border-b border-border"
        >
          {principles.map((principle) => (
            <li
              key={principle.number}
              className="flex gap-6 border-t border-border py-8 md:gap-10"
            >
              <span
                className="w-8 shrink-0 text-body-sm text-muted-foreground"
                aria-hidden="true"
              >
                {principle.number}
              </span>
              <div>
                <h3 className="text-display-md">{principle.title}</h3>
                <p className="mt-3 text-body-lg text-muted-foreground-strong">
                  {principle.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
