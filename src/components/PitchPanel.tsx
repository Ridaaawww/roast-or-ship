"use client";

import { useEffect, useState } from "react";

import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import type { Intensity } from "@/lib/types";

const intensities: { id: Intensity; label: string; hint: string }[] = [
  { id: "gentle", label: "Gentle", hint: "Supportive mentor energy" },
  { id: "standard", label: "Standard", hint: "Classic hackathon roast" },
  { id: "savage", label: "Savage", hint: "Demo-day chaos mode" },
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
    if (speech.transcript) {
      setIdea(speech.transcript);
    }
  }, [speech.transcript]);

  const canSubmit = idea.trim().length >= 10 && !loading;

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-xl">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Step 1</p>
          <h2 className="text-xl font-semibold text-white">Tell your idea</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Talk or type your hackathon pitch. The Clone doesn&apos;t do vague.
          </p>
        </div>

        <label className="block w-full sm:w-48">
          <span className="mb-1 block text-xs text-zinc-500">Your name (optional)</span>
          <input
            value={participantName}
            onChange={(event) => setParticipantName(event.target.value)}
            placeholder="Alex"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none ring-lime-400/0 transition focus:border-lime-500/50 focus:ring-2 focus:ring-lime-400/20"
          />
        </label>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {intensities.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setIntensity(option.id)}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              intensity === option.id
                ? "border-lime-400/60 bg-lime-400/10 text-lime-200"
                : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
            }`}
            title={option.hint}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <textarea
          value={idea}
          onChange={(event) => setIdea(event.target.value)}
          placeholder="We're building an AI that predicts which hackathon teams will actually ship by analyzing their Slack vibes..."
          rows={6}
          className="w-full resize-y rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-3 pr-16 text-sm leading-relaxed text-white outline-none transition focus:border-lime-500/50 focus:ring-2 focus:ring-lime-400/20"
        />

        {speech.supported && (
          <button
            type="button"
            onClick={speech.isListening ? speech.stopListening : speech.startListening}
            className={`absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border transition ${
              speech.isListening
                ? "animate-pulse border-rose-400/60 bg-rose-500/20 text-rose-200"
                : "border-zinc-600 bg-zinc-800 text-zinc-200 hover:border-lime-400/50 hover:text-lime-200"
            }`}
            aria-label={speech.isListening ? "Stop recording" : "Start voice pitch"}
          >
            {speech.isListening ? "■" : "🎙"}
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
        <span>{idea.trim().length} chars · min 10</span>
        {speech.isListening && <span className="text-rose-300">Listening… pitch now</span>}
        {speech.error && <span className="text-rose-400">{speech.error}</span>}
        {!speech.supported && <span>Voice works best in Chrome / Edge</span>}
      </div>

      <button
        type="button"
        disabled={!canSubmit}
        onClick={() =>
          onSubmit({
            idea: idea.trim(),
            intensity,
            participantName: participantName.trim(),
          })
        }
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-lime-400 to-emerald-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? "The Clone is thinking…" : "Roast me → Ship plan"}
      </button>
    </section>
  );
}
