import { Reveal } from "./reveal";
import { DemoForm } from "./demo-form";

export function CtaBand() {
  return (
    <section
      id="book-a-demo"
      className="border-b border-border bg-surface py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Give your queue to an agent that finishes the job.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
            Most teams see Basalt handling real tickets within a week of the
            first call.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <DemoForm />
        </Reveal>
      </div>
    </section>
  );
}
