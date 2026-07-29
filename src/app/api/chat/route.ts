import OpenAI from "openai";
import { detectLanguage, scriptedReply } from "@/lib/bot/fallback";
import { buildSystemPrompt, type ChatMessage } from "@/lib/bot/prompt";
import { getProducts } from "@/lib/data/catalog";

export const runtime = "nodejs";

type ChatRequest = { messages?: ChatMessage[] };

const MAX_TURNS = 12;

export async function POST(request: Request) {
  let body: ChatRequest;
  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter(
      (message): message is ChatMessage =>
        (message?.role === "user" || message?.role === "assistant") &&
        typeof message.content === "string",
    )
    .slice(-MAX_TURNS);

  const lastUserMessage =
    [...messages].reverse().find((message) => message.role === "user")
      ?.content ?? "";

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    const { content, language } = scriptedReply(lastUserMessage);
    return Response.json({ content, language, mode: "scripted" });
  }

  try {
    const client = new OpenAI({ apiKey });
    const products = await getProducts();

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o",
      instructions: buildSystemPrompt(products),
      input: messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
      max_output_tokens: 400,
    });

    const content = response.output_text?.trim();
    if (!content) throw new Error("Empty completion");

    return Response.json({
      content,
      language: detectLanguage(lastUserMessage),
      mode: "ai",
    });
  } catch (error) {
    console.error("[kaamil-bot] falling back to scripted reply", error);
    const { content, language } = scriptedReply(lastUserMessage);
    return Response.json({ content, language, mode: "scripted" });
  }
}
