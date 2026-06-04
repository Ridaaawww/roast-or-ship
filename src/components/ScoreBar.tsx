type ScoreBarProps = {
  label: string;
  value: number;
  accent: "pink" | "cyan";
};

const accents = {
  pink: {
    fill: "linear-gradient(90deg, #f472b6, #a78bfa)",
    glow: "rgba(244,114,182,0.4)",
    text: "#f472b6",
    bg: "rgba(244,114,182,0.06)",
    border: "rgba(244,114,182,0.15)",
    track: "rgba(244,114,182,0.08)",
  },
  cyan: {
    fill: "linear-gradient(90deg, #22d3ee, #4ade80)",
    glow: "rgba(34,211,238,0.4)",
    text: "#22d3ee",
    bg: "rgba(34,211,238,0.06)",
    border: "rgba(34,211,238,0.15)",
    track: "rgba(34,211,238,0.08)",
  },
};

export function ScoreBar({ label, value, accent }: ScoreBarProps) {
  const a = accents[accent];
  const pct = Math.min(Math.max(value / 10, 0), 1) * 100;

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: a.bg, border: `1px solid ${a.border}` }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white/40">
          {label}
        </span>
        <div className="flex items-end gap-0.5">
          <span className="text-2xl font-black" style={{ color: a.text }}>
            {value}
          </span>
          <span className="mb-0.5 text-xs text-white/25">/10</span>
        </div>
      </div>

      <div className="relative h-2 overflow-hidden rounded-full" style={{ background: a.track }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%`, background: a.fill, boxShadow: `0 0 10px ${a.glow}` }}
        />
      </div>

      <div className="mt-1.5 flex justify-between">
        {Array.from({ length: 11 }, (_, i) => (
          <div
            key={i}
            className="h-1 w-px rounded-full"
            style={{
              background: i <= value ? a.text : "rgba(255,255,255,0.08)",
              opacity: i <= value ? 0.5 : 1,
            }}
          />
        ))}
      </div>
    </div>
  );
}
