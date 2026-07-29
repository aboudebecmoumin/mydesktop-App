import { createInquiry } from "@/lib/data/inquiries";
import type { InquiryKind } from "@/lib/types";

export const runtime = "nodejs";

type LeadRequest = {
  full_name?: string;
  phone?: string;
  location?: string;
  message?: string;
  language?: string;
  kind?: string;
};

const allowedKinds: InquiryKind[] = ["quote", "consultation", "chatbot"];

export async function POST(request: Request) {
  let body: LeadRequest;
  try {
    body = (await request.json()) as LeadRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const fullName = body.full_name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";

  if (fullName.length < 2 || phone.replace(/\D/g, "").length < 7) {
    return Response.json(
      { error: "A full name and a reachable phone number are required." },
      { status: 422 },
    );
  }

  const kind = allowedKinds.includes(body.kind as InquiryKind)
    ? (body.kind as InquiryKind)
    : "chatbot";

  try {
    const persisted = await createInquiry({
      kind,
      full_name: fullName,
      phone,
      location: body.location?.trim() || null,
      message: body.message?.trim() || null,
      language: body.language === "so" ? "so" : "en",
    });

    return Response.json({ ok: true, persisted });
  } catch (error) {
    console.error("[kaamil] lead insert failed", error);
    return Response.json(
      { error: "Could not record the lead." },
      { status: 500 },
    );
  }
}
