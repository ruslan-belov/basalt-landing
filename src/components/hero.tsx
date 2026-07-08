"use client";

import { motion, useReducedMotion } from "motion/react";
import { LiveQueuePreview } from "./live-queue-preview";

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
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <LiveQueuePreview />
        </motion.div>
      </div>
    </section>
  );
}
