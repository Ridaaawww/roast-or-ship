"use client";

import { useState } from "react";

import { CloneResponse } from "@/components/CloneResponse";
import { PitchPanel } from "@/components/PitchPanel";
import { StarField } from "@/components/StarField";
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

      if (!res.ok) throw new Error(data.error ?? "Something went wrong");

      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen">
      <StarField />

      {/* Grid overlay */}
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-60" aria-hidden="true" />

      {/* Radial aurora glows */}
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% -10%, rgba(99,179,237,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 10%, rgba(167,139,250,0.10) 0%, transparent 50%),
            radial-gradient(ellipse 50% 30% at 50% 100%, rgba(244,114,182,0.06) 0%, transparent 50%)
          `,
        }}
      />

      {/* Scan-line effect */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.3) 2px, rgba(255,255,255,0.3) 4px)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6">
        {/* ── Nav ── */}
        <nav className="mb-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="h-7 w-7 rounded-lg"
              style={{
                background: "linear-gradient(135deg, #63b3ed, #a78bfa)",
                boxShadow: "0 0 14px rgba(99,179,237,0.5)",
              }}
            />
            <span className="text-sm font-bold tracking-wider text-white/80 uppercase">
              Roast<span className="text-gradient"> or </span>Ship
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ background: "#4ade80", boxShadow: "0 0 6px #4ade80" }}
            />
            <span className="font-mono text-xs text-white/50">v1.0 · HACKATHON MODE</span>
          </div>
        </nav>

        {/* ── Hero ── */}
        <header className="mb-16 text-center">
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/40">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "#a78bfa", boxShadow: "0 0 6px #a78bfa" }}
            />
            AI-powered idea roaster
          </div>

          <h1 className="animate-fade-up delay-100 mt-4 text-[clamp(2.8rem,8vw,6rem)] font-black leading-none tracking-tight text-white">
            Your idea
            <br />
            <span className="text-gradient animate-glitch">deserves the truth.</span>
          </h1>

          <p className="animate-fade-up delay-200 mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/40">
            Drop your hackathon pitch. Your AI clone will tear it apart — then hand you a
            ruthless plan to actually ship it.
          </p>

          {/* Stats row */}
          <div className="animate-fade-up delay-300 mt-10 flex items-center justify-center gap-8">
            {[
              { value: "10k+", label: "ideas roasted" },
              { value: "48h", label: "to ship an MVP" },
              { value: "0%", label: "delusion tolerated" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl font-black text-gradient">{stat.value}</div>
                <div className="mt-0.5 text-xs text-white/30 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </header>

        {/* ── Pitch form ── */}
        <PitchPanel onSubmit={handleSubmit} loading={loading} />

        {error && (
          <div
            className="animate-fade-up mt-6 rounded-2xl border px-5 py-4 text-sm"
            style={{
              background: "rgba(244, 63, 94, 0.08)",
              borderColor: "rgba(244, 63, 94, 0.3)",
              color: "#fda4af",
            }}
          >
            <span className="mr-2 font-mono font-bold text-rose-400">ERROR:</span>
            {error}
          </div>
        )}

        {response && (
          <div className="mt-10">
            <CloneResponse response={response} idea={lastIdea} />
          </div>
        )}

        {/* ── Footer ── */}
        <footer className="mt-24 border-t border-white/5 pt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/20">
            <span>Built for hackathons</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span>Roasts ideas, not people</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span>Now go ship something</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
