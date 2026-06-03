import type { RoastResponse } from "@/lib/types";

import { ScoreBar } from "./ScoreBar";

type CloneResponseProps = {
  response: RoastResponse;
  idea: string;
};

export function CloneResponse({ response, idea }: CloneResponseProps) {
  return (
    <section className="animate-fade-up space-y-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6 shadow-2xl shadow-lime-500/5">
        <div className="mb-4 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lime-300 to-emerald-500 text-2xl shadow-lg shadow-lime-500/20">
            🤖
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-lime-400/80">The Clone says</p>
            <h2 className="mt-1 text-2xl font-bold text-white">{response.headline}</h2>
          </div>
        </div>

        <blockquote className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 text-lg leading-relaxed text-rose-100">
          {response.roast}
        </blockquote>

        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          <span className="font-semibold text-zinc-300">Reality check: </span>
          {response.realityCheck}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ScoreBar label="Roast factor" value={response.roastScore} accent="rose" />
        <ScoreBar label="Ship potential" value={response.shipScore} accent="lime" />
      </div>

      <div className="rounded-2xl border border-lime-500/20 bg-lime-500/5 p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-lime-300">
          48-hour ship plan
        </h3>
        <ol className="space-y-3">
          {response.shipPlan.map((step, index) => (
            <li key={step} className="flex gap-3 text-sm leading-relaxed text-zinc-200">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-400/15 font-mono text-xs text-lime-300">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-t border-lime-500/20 pt-4 text-base font-semibold text-lime-200">
          {response.verdict}
        </p>
      </div>

      <details className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 text-sm text-zinc-400">
        <summary className="cursor-pointer font-medium text-zinc-300">Your original pitch</summary>
        <p className="mt-3 whitespace-pre-wrap leading-relaxed">{idea}</p>
      </details>
    </section>
  );
}
