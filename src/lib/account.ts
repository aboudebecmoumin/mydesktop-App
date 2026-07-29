import { getSupabaseServerClient } from "./supabase/server";
import type { Profile } from "./types";

export interface AccountState {
  configured: boolean;
  email: string | null;
  profile: Profile | null;
}

/** Resolves the current signed-in account and profile for server components. */
export async function getAccount(): Promise<AccountState> {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return { configured: false, email: null, profile: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { configured: true, email: null, profile: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return {
    configured: true,
    email: user.email ?? null,
    profile: (profile as Profile) ?? null,
  };
}
