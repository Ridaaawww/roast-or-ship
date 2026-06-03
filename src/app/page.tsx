"use client";

import { useState } from "react";

import { CloneResponse } from "@/components/CloneResponse";
import { PitchPanel } from "@/components/PitchPanel";
import type { Intensity, RoastResponse } from "@/lib/types";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<RoastResponse | null>(null);
  const [lastIdea, setLastIdea] = useState("");

  async function handleSubmit(payload: {
    idea: string;
    intensity: Intensity;
    participantName: string;
  }) {
    setLoading(true);
    setError(null);
    setResponse(null);
    setLastIdea(payload.idea);

    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as RoastResponse & { error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }

      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(163,230,53,0.12),_transparent_40%),radial-gradient(circle_at_80%_20%,_rgba(244,63,94,0.08),_transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(9,9,11,0.8))]" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-10 sm:px-6">
        <header className="mb-10 text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1 text-xs uppercase tracking-[0.25em] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
            Hackathon mode
          </p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Roast or <span className="text-lime-400">Ship</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
            Pitch your hackathon idea out loud. Your AI clone will roast the delusion, then hand you
            a ruthless 48-hour build plan.
          </p>
        </header>

        <PitchPanel onSubmit={handleSubmit} loading={loading} />

        {error && (
          <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        )}

        {response && (
          <div className="mt-8">
            <CloneResponse response={response} idea={lastIdea} />
          </div>
        )}

        <footer className="mt-auto pt-12 text-center text-xs text-zinc-600">
          Built for hackathons · Roasts ideas, not people · Now go ship something
        </footer>
      </div>
    </main>
  );
}
