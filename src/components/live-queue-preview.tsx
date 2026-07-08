"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

const TICKETS = [
  "Refund policy question",
  "Update billing address",
  "Reset team member password",
  "Change shipping address",
  "Cancel duplicate order",
  "Verify delivery status",
  "Update payment method",
  "Merge duplicate accounts",
];

type Resolved = { id: number; title: string };

export function LiveQueuePreview() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(1189);
  const [feed, setFeed] = useState<Resolved[]>(() =>
    TICKETS.slice(0, 3).map((title, i) => ({ id: i, title }))
  );

  useEffect(() => {
    if (reduce) return;
    let nextId = feed.length;
    const interval = setInterval(() => {
      setCount((c) => c + 1);
      setFeed((current) => {
        const title = TICKETS[nextId % TICKETS.length];
        const next = [{ id: nextId, title }, ...current].slice(0, 3);
        nextId += 1;
        return next;
      });
    }, 2800);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-muted">Resolved today</p>
        <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
      </div>
      <p className="mt-1 font-mono text-4xl font-semibold tabular-nums text-foreground">
        {count.toLocaleString("en-US")}
      </p>

      <div className="mt-6 flex flex-col gap-2 border-t border-border pt-5">
        <AnimatePresence initial={false} mode="popLayout">
          {feed.map((item) => (
            <motion.div
              key={item.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5"
            >
              <CheckCircle
                weight="fill"
                className="h-4 w-4 shrink-0 text-accent"
              />
              <span className="truncate text-sm text-foreground">
                {item.title}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
