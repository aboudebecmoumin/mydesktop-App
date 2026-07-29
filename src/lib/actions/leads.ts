"use server";

import type { LeadFormState } from "@/lib/actions/form-state";
import { createInquiry } from "@/lib/data/inquiries";
import type { InquiryKind } from "@/lib/types";

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/** Shared handler for the quote dialog and the consultation page form. */
export async function submitLead(
  _previous: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const kindValue = readString(formData, "kind");
  const kind: InquiryKind =
    kindValue === "consultation" ? "consultation" : "quote";
  const fullName = readString(formData, "full_name");
  const phone = readString(formData, "phone");

  if (fullName.length < 2) {
    return { status: "error", message: "Please share your full name." };
  }

  if (phone.replace(/\D/g, "").length < 7) {
    return {
      status: "error",
      message: "Please share a reachable phone or WhatsApp number.",
    };
  }

  try {
    const persisted = await createInquiry({
      kind,
      full_name: fullName,
      phone,
      location: readString(formData, "location") || null,
      message: readString(formData, "message") || null,
      language: readString(formData, "language") === "so" ? "so" : "en",
      product_id: readString(formData, "product_id") || null,
      project_id: readString(formData, "project_id") || null,
    });

    return {
      status: "success",
      message: persisted
        ? kind === "consultation"
          ? "Thank you. Our studio will call to confirm your site visit."
          : "Thank you. Your quote request is with our estimating team."
        : "Received. Supabase is not connected yet, so this request was not stored.",
    };
  } catch {
    return {
      status: "error",
      message:
        "We could not send that just now. Please call the studio instead.",
    };
  }
}
