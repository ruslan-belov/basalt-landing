import {
  Lock,
  ClipboardText,
  UsersThree,
  Globe,
  Key,
  HandPalm,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./reveal";

const CONTROLS = [
  { icon: Lock, label: "End-to-end encryption" },
  { icon: ClipboardText, label: "Full audit logs" },
  { icon: UsersThree, label: "Role-based permissions" },
  { icon: Globe, label: "GDPR-ready" },
  { icon: Key, label: "API authentication" },
  { icon: HandPalm, label: "Human approval workflow" },
] as const;

const LOG_ENTRIES = [
  "Role-based access verified",
  "API request authenticated",
  "Escalation approved by human reviewer",
] as const;

export function Security() {
  return (
    <section id="security" className="border-b border-border py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <h2 className="max-w-md text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Enterprise-grade security by default.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Basalt is built for teams that need every action to be
            explainable, permissioned, and traceable — not a black box.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            {CONTROLS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-sm text-foreground"
              >
                <Icon
                  weight="regular"
                  className="h-4 w-4 shrink-0 text-accent"
                />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-baseline justify-between">
              <p className="text-sm text-muted">Audit log</p>
              <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
              {LOG_ENTRIES.map((entry) => (
                <div key={entry} className="flex items-center gap-2.5">
                  <CheckCircle
                    weight="fill"
                    className="h-4 w-4 shrink-0 text-accent"
                  />
                  <span className="truncate text-sm text-foreground">
                    {entry}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-border pt-5 text-xs text-muted">
              Every decision Basalt makes is logged, timestamped, and
              reviewable.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
