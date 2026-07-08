export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="var(--accent)" />
      <path
        d="M10 21.5V10.5L16 16L22 10.5V21.5"
        stroke="var(--accent-foreground)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CUSTOMER_MARKS: Record<string, { initial: string; wide?: boolean }> = {
  Corven: { initial: "C" },
  Feldspar: { initial: "F" },
  Halden: { initial: "H" },
  Norwood: { initial: "N" },
  Tessellate: { initial: "T" },
  Ashgrove: { initial: "A" },
};

export function CustomerMark({ name }: { name: keyof typeof CUSTOMER_MARKS }) {
  const mark = CUSTOMER_MARKS[name];
  return (
    <div
      className="flex items-center gap-2 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
      role="img"
      aria-label={name}
    >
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
          fontSize="13"
          fontWeight="600"
          fill="currentColor"
        >
          {mark.initial}
        </text>
      </svg>
      <span className="text-sm font-medium tracking-tight text-foreground">
        {name}
      </span>
    </div>
  );
}

export { CUSTOMER_MARKS };
