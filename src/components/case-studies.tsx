import { Reveal } from "./reveal";

const CASES = [
  {
    tag: "E-commerce",
    stat: "-43%",
    label: "average response time",
    body: "A retail support team let Basalt handle order and shipping questions, cutting first-response time nearly in half.",
  },
  {
    tag: "SaaS",
    stat: "2.4×",
    label: "faster ticket resolution",
    body: "A product support queue went from same-day to near-instant resolution on billing and account questions.",
  },
  {
    tag: "Enterprise",
    stat: "98%",
    label: "AI resolution accuracy",
    body: "With full account context and internal docs, escalations dropped to only the tickets that truly needed a human.",
  },
] as const;

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="border-b border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Results teams see
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal
              key={c.tag}
              delay={i * 0.08}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-accent">
                {c.tag}
              </p>
              <p className="mt-4 font-mono text-4xl font-semibold tabular-nums text-foreground">
                {c.stat}
              </p>
              <p className="mt-1 text-sm text-muted">{c.label}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {c.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
