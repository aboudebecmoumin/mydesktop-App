import { demoInquiries } from "@/lib/demo-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { InquiryKind, InquiryStatus, LeadInquiry } from "@/lib/types";

export type NewInquiry = {
  kind: InquiryKind;
  full_name: string;
  phone: string;
  location?: string | null;
  message?: string | null;
  language?: "en" | "so" | null;
  product_id?: string | null;
  project_id?: string | null;
};

export async function getInquiries(): Promise<LeadInquiry[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoInquiries;

  const { data, error } = await supabase
    .from("lead_inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return demoInquiries;
  return data as LeadInquiry[];
}

/**
 * Persists a lead. Returns `false` when Supabase is not configured so the
 * caller can still confirm to the visitor while logging the miss server-side.
 */
export async function createInquiry(input: NewInquiry): Promise<boolean> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    console.warn("[kaamil] lead captured in showroom mode (not persisted)", {
      kind: input.kind,
      phone: input.phone,
    });
    return false;
  }

  const { data: auth } = await supabase.auth.getUser();
  const { error } = await supabase.from("lead_inquiries").insert({
    ...input,
    location: input.location ?? null,
    message: input.message ?? null,
    language: input.language ?? "en",
    product_id: input.product_id ?? null,
    project_id: input.project_id ?? null,
    user_id: auth.user?.id ?? null,
    status: "new" satisfies InquiryStatus,
  });

  if (error) throw new Error(error.message);
  return true;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return;

  const { error } = await supabase
    .from("lead_inquiries")
    .update({ status })
    .eq("id", id);

  if (error) throw new Error(error.message);
}
