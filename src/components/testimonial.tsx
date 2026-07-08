import { Reveal } from "./reveal";

export function Testimonial() {
  return (
    <section className="border-b border-border py-28 lg:py-36">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <Reveal>
          <p className="text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
            &ldquo;Basalt closed our ticket backlog in a week and kept closing
            it. Our team finally works on the tickets that need a
            human.&rdquo;
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8">
            <p className="text-sm font-medium text-foreground">
              Priya Ramesh
            </p>
            <p className="text-sm text-muted">
              Director of Support Operations - Norwood Retail Group
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
