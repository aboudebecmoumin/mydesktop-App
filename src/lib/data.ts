import { getSupabaseServerClient } from "./supabase/server";
import { SAMPLE_GALLERY, SAMPLE_PRODUCTS } from "./sampleData";
import type { ProjectGalleryItem, Product } from "./types";

/**
 * Fetch published gallery items. Falls back to sample data when Supabase is
 * unconfigured or returns nothing, so the portfolio is never empty.
 */
export async function getGallery(): Promise<ProjectGalleryItem[]> {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return SAMPLE_GALLERY;

  const { data, error } = await supabase
    .from("project_gallery")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return SAMPLE_GALLERY;
  return data as ProjectGalleryItem[];
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return SAMPLE_PRODUCTS;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) return SAMPLE_PRODUCTS;
  return data as Product[];
}
