import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { asString, isOneOf, sanitizePhone } from "@/lib/validation";

const SOURCES = ["quote", "chatbot", "consultation"] as const;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = asString(data.name, { max: 120 });
  if (!name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const lead = {
    name,
    phone: sanitizePhone(data.phone),
    location: asString(data.location, { max: 160 }),
    message: asString(data.message, { max: 2000 }),
    source: isOneOf(data.source, SOURCES) ? data.source : "quote",
  };

  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    // Showcase mode: no DB configured. Accept the lead so the UI flow works.
    console.info("[lead] captured (no DB configured):", lead);
    return NextResponse.json({ ok: true, stored: false });
  }

  const { error } = await supabase.from("lead_inquiries").insert(lead);
  if (error) {
    return NextResponse.json({ error: "Could not save" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, stored: true });
}
