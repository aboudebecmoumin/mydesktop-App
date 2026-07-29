import { redirect } from "next/navigation";
import { demoInquiries } from "@/lib/demo-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Profile } from "@/lib/types";

/** Signed-in identity used by the dashboards, or `null` when anonymous. */
export async function getProfile(): Promise<Profile | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, role")
    .eq("id", user.id)
    .maybeSingle();

  return (
    (data as Profile | null) ?? {
      id: user.id,
      email: user.email ?? "",
      full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
      phone: (user.user_metadata?.phone as string | undefined) ?? null,
      role: "client",
    }
  );
}

const showroomProfile: Profile = {
  id: "showroom-preview",
  email: "preview@kaamildecor.com",
  full_name: "Showroom Preview",
  phone: demoInquiries[0].phone,
  role: "admin",
};

/**
 * Dashboards render read-only demo content when Supabase is absent, so the
 * design can be reviewed before the project is provisioned.
 */
export async function requireProfile(next: string): Promise<Profile> {
  if (!isSupabaseConfigured()) return showroomProfile;

  const profile = await getProfile();
  if (!profile) redirect(`/login?next=${encodeURIComponent(next)}`);
  return profile;
}

export async function requireAdmin(next: string): Promise<Profile> {
  const profile = await requireProfile(next);
  if (profile.role !== "admin") redirect("/account");
  return profile;
}
