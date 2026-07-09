import { Reveal } from "./reveal";

const TOOLS = [
  "Zendesk",
  "Intercom",
  "Slack",
  "Salesforce",
  "HubSpot",
  "Notion",
  "Linear",
  "Jira",
] as const;

function ToolMark({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0">
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect
          x="0.5"
          y="0.5"
          width="27"
          height="27"
          rx="7"
          stroke="currentColor"
          strokeOpacity="0.4"
        />
        <text
          x="14"
          y="19"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="currentColor"
        >
          {name.charAt(0)}
        </text>
      </svg>
      <span className="text-sm font-medium tracking-tight text-foreground">
        {name}
      </span>
    </div>
  );
}

export function Integrations() {
  return (
    <section
      id="integrations"
      className="border-b border-border py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Connect with the tools your team already uses.
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mt-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TOOLS.map((name) => (
              <ToolMark key={name} name={name} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
