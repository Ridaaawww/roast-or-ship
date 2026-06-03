type ScoreBarProps = {
  label: string;
  value: number;
  accent: "rose" | "lime";
};

export function ScoreBar({ label, value, accent }: ScoreBarProps) {
  const pct = Math.min(10, Math.max(0, value)) * 10;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-300">{label}</span>
        <span className="font-mono text-zinc-400">{value}/10</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            accent === "rose"
              ? "bg-gradient-to-r from-rose-500 to-orange-400"
              : "bg-gradient-to-r from-lime-400 to-emerald-400"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
