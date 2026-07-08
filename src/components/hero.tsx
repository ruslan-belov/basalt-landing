"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-16 md:pt-20 lg:pt-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="max-w-xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl">
            An AI agent that actually finishes the ticket.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Basalt reads every ticket, resolves what it can, and hands the
            rest to your team with full context.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#book-a-demo"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-transform active:scale-[0.98]"
            >
              Book a demo
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              See how it works
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src="https://picsum.photos/seed/basalt-agent-console/900/1125"
              alt="Abstract dark technical texture representing an AI operations console"
              fill
              priority
              className="object-cover opacity-70 grayscale"
              sizes="(min-width: 1024px) 500px, 90vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-border bg-surface-elevated px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:left-6"
          >
            <CheckCircle
              weight="fill"
              className="h-8 w-8 shrink-0 text-accent"
            />
            <div>
              <p className="text-sm font-medium text-foreground">
                Ticket #4192 resolved
              </p>
              <p className="text-xs text-muted">Refund policy question</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
