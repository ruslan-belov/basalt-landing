import { Reveal } from "./reveal";

const STEPS = [
  {
    number: "01",
    title: "Connect your queues",
    body: "Basalt plugs into your existing helpdesk, CRM, and internal tools in an afternoon.",
  },
  {
    number: "02",
    title: "Understand the request",
    body: "It reads full context, past tickets, account history, and internal docs, before acting.",
  },
  {
    number: "03",
    title: "Resolve or escalate",
    body: "Straightforward requests get closed immediately. Anything uncertain routes to your team with a summary attached.",
  },
  {
    number: "04",
    title: "Improve every week",
    body: "Basalt learns from every escalation your team resolves, so fewer tickets need a human next time.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            How Basalt works
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.08}>
              <span className="font-mono text-sm text-accent">
                {step.number}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
