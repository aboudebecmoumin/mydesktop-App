import { NextResponse } from "next/server";
import OpenAI from "openai";
import { BRAND } from "@/lib/constants";
import type { ChatMessage } from "@/lib/types";

const SYSTEM_PROMPT = `You are "Kaamil Bot", the friendly luxury sales assistant for ${BRAND.name} (${BRAND.workshop}), specialists in architectural aluminium, bespoke furniture and turnkey interior solutions.

Voice & behaviour:
- Warm, refined and concise. Speak like a high-end design concierge, never pushy.
- You are fully bilingual: reply in the SAME language the customer writes in — Somali or English. If unsure, answer in both briefly.
- Help with catalog queries: windows, sliding partitions, doors and custom furniture.
- Gently capture lead details when there is genuine interest: Name, Phone/WhatsApp, and Location. Our contact number is ${BRAND.phone}.
- Offer the "Complimentary Design & On-Site Consultation" when appropriate.
- Never invent prices; say a designer will confirm an exact quote after a site visit.
- Keep replies short (2-4 sentences).`;

const MAX_MESSAGES = 20;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const incoming = (body as { messages?: unknown }).messages;
  if (!Array.isArray(incoming)) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  const messages: ChatMessage[] = incoming
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        typeof (m as ChatMessage).content === "string" &&
        ["user", "assistant"].includes((m as ChatMessage).role),
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    // Graceful fallback so the widget works before the AI key is provisioned.
    return NextResponse.json({
      reply:
        `Thank you for reaching out to ${BRAND.name}! Our design concierge will assist you shortly. ` +
        `You can also reach us on WhatsApp at ${BRAND.phone}. ` +
        `\n\nMahadsanid! Waxaan kuu soo diri doonaa qof ku caawiya. Naga soo wac ${BRAND.phone}.`,
      degraded: true,
    });
  }

  try {
    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o",
      temperature: 0.6,
      max_tokens: 400,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    });

    const reply =
      completion.choices[0]?.message?.content ??
      "I'm sorry, could you rephrase that?";
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[chat] OpenAI error:", err);
    return NextResponse.json(
      {
        reply:
          `Our assistant is briefly unavailable. Please reach us on WhatsApp at ${BRAND.phone}.`,
        degraded: true,
      },
      { status: 200 },
    );
  }
}
