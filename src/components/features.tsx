import Image from "next/image";
import {
  Handshake,
  PlugsConnected,
  ShieldCheck,
  Lightning,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./reveal";

export function Features() {
  return (
    <section id="product" className="border-b border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Built to close tickets, not just triage them.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <Reveal
            delay={0.05}
            className="relative overflow-hidden rounded-2xl border border-border sm:col-span-2 lg:col-span-2 lg:row-span-2"
          >
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <Image
                src="https://picsum.photos/seed/basalt-context-layer/900/900"
                alt="Abstract dark data texture representing layered account context"
                fill
                className="object-cover opacity-60 grayscale"
                sizes="(min-width: 1024px) 600px, 90vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-xl font-semibold text-foreground">
                  Full context, every time
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  Reads account history, prior tickets, and internal docs
                  before it responds.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <Handshake weight="regular" className="h-6 w-6 text-accent" />
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Human handoff, done right
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Escalations arrive with a written summary, not a blank ticket.
            </p>
          </Reveal>

          <Reveal
            delay={0.15}
            className="rounded-2xl border border-border p-6"
            style={{
              background:
                "linear-gradient(160deg, var(--surface-elevated), var(--surface))",
            }}
          >
            <PlugsConnected weight="regular" className="h-6 w-6 text-accent" />
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Works inside your stack
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Connects to Zendesk, Intercom, Salesforce, and your internal
              APIs.
            </p>
          </Reveal>

          <Reveal
            delay={0.2}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <ShieldCheck weight="regular" className="h-6 w-6 text-accent" />
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Auditable by design
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Every decision is logged and explainable, never a black box.
            </p>
          </Reveal>

          <Reveal
            delay={0.25}
            className="rounded-2xl border border-border p-6"
            style={{
              background:
                "linear-gradient(160deg, var(--surface-elevated), var(--surface))",
            }}
          >
            <Lightning weight="regular" className="h-6 w-6 text-accent" />
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Live within a week
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Most teams have Basalt handling real tickets days after
              connecting.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
