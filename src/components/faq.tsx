"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./reveal";

const FAQS = [
  {
    q: "How long does it take to set up?",
    a: "Most teams connect their first queue in an afternoon and have Basalt handling real tickets within a week.",
  },
  {
    q: "What happens when Basalt isn't sure?",
    a: "It escalates to your team with a written summary of what it found, instead of leaving a blank ticket.",
  },
  {
    q: "How accurate is it?",
    a: "Basalt only resolves tickets it has full context for. Anything uncertain routes to a human by design.",
  },
  {
    q: "Which tools does it integrate with?",
    a: "Zendesk, Intercom, Slack, Salesforce, HubSpot, Notion, Linear, Jira, and internal APIs via webhook.",
  },
  {
    q: "Is our data secure?",
    a: "Yes. All traffic is encrypted end-to-end, access is role-based, and every decision is logged for audit.",
  },
  {
    q: "Do you offer a free trial?",
    a: "There's no self-serve trial. Book a demo and we'll set up a pilot on a real queue with your team.",
  },
  {
    q: "Can we control what Basalt is allowed to do?",
    a: "Yes. Permissions are configurable per queue, from fully autonomous to approval-required on every action.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="border-b border-border py-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="text-base font-medium text-foreground">{q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 text-muted"
        >
          <CaretDown weight="bold" className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pt-3 text-sm leading-relaxed text-muted">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="border-b border-border py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          {FAQS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
