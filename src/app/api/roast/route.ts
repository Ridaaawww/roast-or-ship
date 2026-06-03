import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

import { buildRoastSystemPrompt } from "@/lib/prompts";
import type { RoastRequest, RoastResponse } from "@/lib/types";

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Missing ANTHROPIC_API_KEY. Copy .env.local.example to .env.local and add your key.",
      },
      { status: 500 },
    );
  }

  let body: RoastRequest;

  try {
    body = (await request.json()) as RoastRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const idea = body.idea?.trim();

  if (!idea || idea.length < 10) {
    return NextResponse.json(
      { error: "Pitch your idea in at least 10 characters." },
      { status: 400 },
    );
  }

  const intensity = body.intensity ?? "standard";
  const participantName = body.participantName?.trim();

  const userMessage = participantName
    ? `Participant: ${participantName}\n\nPitch:\n${idea}`
    : `Pitch:\n${idea}`;

  const client = new Anthropic({ apiKey });

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: buildRoastSystemPrompt(intensity),
      messages: [{ role: "user", content: userMessage }],
    });

    const textBlock = message.content.find((block) => block.type === "text");

    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json({ error: "Empty model response" }, { status: 502 });
    }

    const parsed = JSON.parse(textBlock.text) as RoastResponse;

    return NextResponse.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Roast failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
