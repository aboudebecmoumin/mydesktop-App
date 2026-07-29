import { demoProducts, demoProjects } from "@/lib/demo-data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GalleryProject, Product } from "@/lib/types";

export async function getProducts(): Promise<Product[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoProducts;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_published", true)
    .order("name");

  if (error || !data) return demoProducts;
  return data as Product[];
}

export async function getAllProductsForAdmin(): Promise<Product[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoProducts;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("name");

  if (error || !data) return demoProducts;
  return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return demoProducts.find((product) => product.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) return demoProducts.find((p) => p.slug === slug) ?? null;
  return (data as Product | null) ?? null;
}

export async function getProjects(): Promise<GalleryProject[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoProjects;

  const { data, error } = await supabase
    .from("project_gallery")
    .select("*")
    .eq("is_published", true)
    .order("sort_order");

  if (error || !data) return demoProjects;
  return data as GalleryProject[];
}

export async function getAllProjectsForAdmin(): Promise<GalleryProject[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoProjects;

  const { data, error } = await supabase
    .from("project_gallery")
    .select("*")
    .order("sort_order");

  if (error || !data) return demoProjects;
  return data as GalleryProject[];
}
