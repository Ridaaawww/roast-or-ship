"use client";

import { useEffect, useState } from "react";

import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { Intensity } from "@/lib/types";

const intensities: { id: Intensity; label: string; hint: string; color: string; glow: string }[] =
  [
    {
      id: "gentle",
      label: "Gentle",
      hint: "Supportive mentor energy",
      color: "rgba(34,211,238,0.15)",
      glow: "rgba(34,211,238,0.4)",
    },
    {
      id: "standard",
      label: "Standard",
      hint: "Classic hackathon roast",
      color: "rgba(167,139,250,0.15)",
      glow: "rgba(167,139,250,0.4)",
    },
    {
      id: "savage",
      label: "Savage 🔥",
      hint: "Demo-day chaos mode",
      color: "rgba(244,114,182,0.15)",
      glow: "rgba(244,114,182,0.4)",
    },
  ];

type PitchPanelProps = {
  onSubmit: (payload: { idea: string; intensity: Intensity; participantName: string }) => void;
  loading: boolean;
};

export function PitchPanel({ onSubmit, loading }: PitchPanelProps) {
  const [idea, setIdea] = useState("");
  const [participantName, setParticipantName] = useState("");
  const [intensity, setIntensity] = useState<Intensity>("standard");
  const speech = useSpeechRecognition();

  useEffect(() => {
    if (speech.transcript) setIdea(speech.transcript);
  }, [speech.transcript]);

  const canSubmit = idea.trim().length >= 10 && !loading;
  const selected = intensities.find((i) => i.id === intensity)!;

  return (
    <section
      className="animate-fade-up delay-400 relative overflow-hidden rounded-3xl p-px"
      style={{
        background: `linear-gradient(135deg, rgba(99,179,237,0.3), rgba(167,139,250,0.2), rgba(244,114,182,0.1))`,
      }}
    >
      {/* Inner card */}
      <div
        className="relative rounded-3xl p-8"
        style={{ background: "rgba(6, 6, 26, 0.95)", backdropFilter: "blur(20px)" }}
      >
        {/* Corner decorations */}
        <div
          className="pointer-events-none absolute left-0 top-0 h-24 w-24 rounded-tl-3xl opacity-20"
          style={{
            background:
              "radial-gradient(circle at 0 0, rgba(99,179,237,0.8), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 rounded-br-3xl opacity-10"
          style={{
            background:
              "radial-gradient(circle at 100% 100%, rgba(244,114,182,0.8), transparent 70%)",
          }}
        />

        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{
                  background: "rgba(99,179,237,0.12)",
                  color: "#63b3ed",
                  border: "1px solid rgba(99,179,237,0.2)",
                }}
              >
                STEP 01
              </span>
            </div>
            <h2 className="text-2xl font-black text-white">Pitch your idea</h2>
            <p className="mt-1 text-sm text-white/40">
              The Clone doesn&apos;t do vague. Be specific.
            </p>
          </div>

          <label className="block w-full sm:w-52">
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-white/30">
              Your name (optional)
            </span>
            <input
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              placeholder="e.g. Alex"
              className="w-full rounded-xl px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/20"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(99,179,237,0.5)";
                e.target.style.boxShadow = "0 0 0 3px rgba(99,179,237,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.1)";
                e.target.style.boxShadow = "none";
              }}
            />
          </label>
        </div>

        {/* Intensity selector */}
        <div className="mb-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-white/30">
            Roast intensity
          </p>
          <div className="flex flex-wrap gap-2">
            {intensities.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setIntensity(option.id)}
                title={option.hint}
                className="relative rounded-xl px-4 py-2 text-sm font-semibold transition-all"
                style={
                  intensity === option.id
                    ? {
                        background: option.color,
                        border: `1px solid ${option.glow}`,
                        color: "white",
                        boxShadow: `0 0 12px ${option.color}`,
                      }
                    : {
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "rgba(255,255,255,0.4)",
                      }
                }
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-white/25">{selected.hint}</p>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="We're building an AI that predicts which hackathon teams will actually ship by analyzing their Slack vibes and GitHub commit frequency..."
            rows={6}
            className="w-full resize-y rounded-2xl px-5 py-4 pr-16 text-sm leading-relaxed text-white outline-none transition placeholder:text-white/20"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "rgba(99,179,237,0.4)";
              e.target.style.boxShadow = "0 0 0 3px rgba(99,179,237,0.08), 0 0 20px rgba(99,179,237,0.05)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255,255,255,0.08)";
              e.target.style.boxShadow = "none";
            }}
          />

          {speech.supported && (
            <button
              type="button"
              onClick={speech.isListening ? speech.stopListening : speech.startListening}
              className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-xl transition-all"
              style={
                speech.isListening
                  ? {
                      background: "rgba(244, 63, 94, 0.2)",
                      border: "1px solid rgba(244, 63, 94, 0.5)",
                      boxShadow: "0 0 16px rgba(244, 63, 94, 0.3)",
                      animation: "pulse-glow 1.5s ease-in-out infinite",
                    }
                  : {
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }
              }
              aria-label={speech.isListening ? "Stop recording" : "Start voice pitch"}
            >
              {speech.isListening ? (
                <span style={{ color: "#f87171", fontSize: "10px", fontWeight: 900 }}>■</span>
              ) : (
                <span style={{ fontSize: "18px" }}>🎙</span>
              )}
            </button>
          )}
        </div>

        {/* Char count + status */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 font-mono text-xs text-white/25">
            <span>{idea.trim().length} / min 10 chars</span>
            {idea.trim().length >= 10 && (
              <span style={{ color: "#4ade80" }}>✓ ready</span>
            )}
          </div>
          <div className="text-xs text-white/25">
            {speech.isListening && <span style={{ color: "#f87171" }}>● Recording…</span>}
            {speech.error && <span style={{ color: "#f87171" }}>{speech.error}</span>}
            {!speech.supported && <span>Voice: Chrome / Edge only</span>}
          </div>
        </div>

        {/* Submit */}
        <button
          type="button"
          disabled={!canSubmit}
          onClick={() =>
            onSubmit({ idea: idea.trim(), intensity, participantName: participantName.trim() })
          }
          className="group relative mt-6 w-full overflow-hidden rounded-2xl py-4 text-sm font-black uppercase tracking-widest transition-all disabled:cursor-not-allowed disabled:opacity-30"
          style={
            canSubmit
              ? {
                  background: "linear-gradient(135deg, #63b3ed, #a78bfa, #f472b6)",
                  color: "white",
                  boxShadow: "0 0 30px rgba(99,179,237,0.3), 0 4px 20px rgba(0,0,0,0.4)",
                }
              : {
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.2)",
                }
          }
        >
          {/* Shimmer */}
          {canSubmit && (
            <span
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)",
              }}
            />
          )}
          {loading ? (
            <span className="flex items-center justify-center gap-3">
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Clone is analyzing…
            </span>
          ) : (
            "Roast me → Ship plan"
          )}
        </button>
      </div>
    </section>
  );
}
