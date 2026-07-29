import { demoInquiries, demoOrders, demoSavedDesigns } from "@/lib/demo-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { LeadInquiry, Order, SavedDesign } from "@/lib/types";

export async function getMyOrders(userId: string): Promise<Order[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoOrders;

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return demoOrders;
  return data as Order[];
}

export async function getMySavedDesigns(
  userId: string,
): Promise<SavedDesign[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoSavedDesigns;

  const { data, error } = await supabase
    .from("saved_designs")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return demoSavedDesigns;
  return data as SavedDesign[];
}

export async function getMyConsultations(
  userId: string,
): Promise<LeadInquiry[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return demoInquiries.filter((inquiry) => inquiry.kind === "consultation");
  }

  const { data, error } = await supabase
    .from("lead_inquiries")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as LeadInquiry[];
}
