"use client";

import { useEffect, useState } from "react";

import type { RoastResponse } from "@/lib/types";
import { ScoreBar } from "./ScoreBar";

type CloneResponseProps = {
  response: RoastResponse;
  idea: string;
};

export function CloneResponse({ response, idea }: CloneResponseProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`space-y-5 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>

      {/* ── Clone identity header ── */}
      <div
        className="relative overflow-hidden rounded-3xl p-px"
        style={{
          background: "linear-gradient(135deg, rgba(244,114,182,0.5), rgba(167,139,250,0.3), rgba(99,179,237,0.2))",
        }}
      >
        <div
          className="relative rounded-3xl p-6 sm:p-8"
          style={{ background: "rgba(6,6,26,0.97)", backdropFilter: "blur(20px)" }}
        >
          {/* Glow corner */}
          <div
            className="pointer-events-none absolute right-0 top-0 h-40 w-40 opacity-20"
            style={{
              background: "radial-gradient(circle at 100% 0, rgba(244,114,182,0.9), transparent 70%)",
            }}
          />

          {/* Clone badge */}
          <div className="mb-6 flex items-center gap-4">
            <div className="relative">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                style={{
                  background: "linear-gradient(135deg, rgba(244,114,182,0.2), rgba(167,139,250,0.2))",
                  border: "1px solid rgba(244,114,182,0.3)",
                  boxShadow: "0 0 20px rgba(244,114,182,0.2), 0 0 60px rgba(167,139,250,0.1)",
                }}
              >
                🤖
              </div>
              {/* Status dot */}
              <span
                className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2"
                style={{
                  background: "#f472b6",
                  borderColor: "#06061a",
                  boxShadow: "0 0 8px #f472b6",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
            </div>
            <div>
              <p
                className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em]"
                style={{ color: "#f472b6" }}
              >
                THE CLONE · ACTIVE
              </p>
              <h2 className="text-2xl font-black leading-tight text-white sm:text-3xl">
                {response.headline}
              </h2>
            </div>
          </div>

          {/* Roast block */}
          <div
            className="relative rounded-2xl p-5"
            style={{
              background: "rgba(244,114,182,0.06)",
              border: "1px solid rgba(244,114,182,0.15)",
            }}
          >
            <div
              className="absolute left-0 top-0 h-full w-1 rounded-l-2xl"
              style={{
                background: "linear-gradient(180deg, #f472b6, #a78bfa)",
                boxShadow: "0 0 10px rgba(244,114,182,0.5)",
              }}
            />
            <p className="pl-2 text-base leading-relaxed text-white/90 sm:text-lg">
              {response.roast}
            </p>
          </div>

          {/* Reality check */}
          <div className="mt-5 flex items-start gap-3">
            <span
              className="mt-0.5 shrink-0 rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest"
              style={{
                background: "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.25)",
                color: "#a78bfa",
              }}
            >
              REALITY CHECK
            </span>
            <p className="text-sm leading-relaxed text-white/50">{response.realityCheck}</p>
          </div>
        </div>
      </div>

      {/* ── Scores ── */}
      <div className="grid gap-4 sm:grid-cols-2">
        <ScoreBar label="Roast factor" value={response.roastScore} accent="pink" />
        <ScoreBar label="Ship potential" value={response.shipScore} accent="cyan" />
      </div>

      {/* ── 48-hour ship plan ── */}
      <div
        className="relative overflow-hidden rounded-3xl p-px"
        style={{
          background: "linear-gradient(135deg, rgba(34,211,238,0.3), rgba(74,222,128,0.2))",
        }}
      >
        <div
          className="relative rounded-3xl p-6 sm:p-8"
          style={{ background: "rgba(6,6,26,0.97)", backdropFilter: "blur(20px)" }}
        >
          <div
            className="pointer-events-none absolute left-0 top-0 h-32 w-32 opacity-15"
            style={{
              background: "radial-gradient(circle at 0 0, rgba(34,211,238,0.9), transparent 70%)",
            }}
          />

          <div className="mb-6 flex items-center gap-3">
            <span
              className="rounded-xl px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest"
              style={{
                background: "rgba(34,211,238,0.1)",
                border: "1px solid rgba(34,211,238,0.25)",
                color: "#22d3ee",
              }}
            >
              STEP 02
            </span>
            <h3 className="text-lg font-black text-white">48-hour ship plan</h3>
          </div>

          <ol className="space-y-3">
            {response.shipPlan.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl px-4 py-3 transition-all"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  animationDelay: `${i * 80}ms`,
                }}
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-black"
                  style={{
                    background: "rgba(34,211,238,0.1)",
                    border: "1px solid rgba(34,211,238,0.2)",
                    color: "#22d3ee",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed text-white/75">{step}</span>
              </li>
            ))}
          </ol>

          {/* Verdict */}
          <div
            className="mt-6 rounded-2xl px-5 py-4"
            style={{
              background: "linear-gradient(135deg, rgba(34,211,238,0.08), rgba(74,222,128,0.05))",
              border: "1px solid rgba(34,211,238,0.2)",
            }}
          >
            <p
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "rgba(34,211,238,0.6)" }}
            >
              VERDICT
            </p>
            <p className="mt-2 text-base font-black text-white sm:text-lg">
              {response.verdict}
            </p>
          </div>
        </div>
      </div>

      {/* ── Original pitch ── */}
      <details
        className="group rounded-2xl"
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <summary
          className="flex cursor-pointer select-none items-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold text-white/40 transition-colors hover:text-white/60"
        >
          <span
            className="font-mono text-xs transition-transform group-open:rotate-90"
            style={{ color: "rgba(99,179,237,0.5)" }}
          >
            ▶
          </span>
          Original pitch
        </summary>
        <div className="px-5 pb-5">
          <p
            className="whitespace-pre-wrap rounded-xl p-4 text-sm leading-relaxed text-white/40"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.04)",
              fontFamily: "var(--font-geist-mono)",
            }}
          >
            {idea}
          </p>
        </div>
      </details>
    </div>
  );
}
