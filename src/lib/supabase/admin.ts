import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabaseUrl } from "./env";

/**
 * Service-role client for privileged server-side work (storage uploads,
 * seeding). Never import this from a Client Component.
 */
export function createSupabaseServiceClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!isSupabaseConfigured() || !serviceKey) return null;

  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
