# Roast or Ship

Hackathon participants pitch their idea (voice or text). An AI **Clone** roasts the pitch, then pushes them to actually build it with a 48-hour ship plan.

## Quick start

```bash
cd projects/roast-or-ship
cp .env.local.example .env.local
# Add your Anthropic API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

1. **Tell** — Speak or type your hackathon pitch
2. **Roast** — The Clone roasts scope creep, vague ideas, and "AI wrapper" energy
3. **Ship** — You get a numbered MVP plan + roast/ship scores

## Intensity modes

- **Gentle** — Supportive mentor roasts
- **Standard** — Classic hackathon honesty
- **Savage** — Demo-day chaos gremlin

## Stack

- Next.js 16 (App Router)
- Tailwind CSS
- Anthropic Claude API
- Web Speech API (browser voice input)

## API

`POST /api/roast`

```json
{
  "idea": "We're building...",
  "intensity": "standard",
  "participantName": "Alex"
}
```

## Hackathon booth tip

Run on a laptop with a big mic button. Let people pitch out loud — the roast is the entertainment, the ship plan is the value.
