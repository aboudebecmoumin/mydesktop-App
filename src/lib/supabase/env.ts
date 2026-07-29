export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * The site runs in "showroom mode" when Supabase is not configured: every read
 * falls back to the curated demo catalogue and every write is rejected with a
 * readable message instead of crashing the render.
 */
export function isSupabaseConfigured(): boolean {
  return supabaseUrl.length > 0 && supabaseAnonKey.length > 0;
}

export class ShowroomModeError extends Error {
  constructor() {
    super(
      "Supabase is not configured, so this change was not saved. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable the dashboards.",
    );
    this.name = "ShowroomModeError";
  }
}
