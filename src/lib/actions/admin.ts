"use server";

import { revalidatePath } from "next/cache";
import type { AdminFormState } from "@/lib/actions/form-state";
import { requireAdmin } from "@/lib/auth";
import { updateInquiryStatus } from "@/lib/data/inquiries";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  categories,
  type Category,
  type GalleryProject,
  type InquiryStatus,
} from "@/lib/types";

const showroomState: AdminFormState = {
  status: "error",
  message:
    "Showroom mode: connect Supabase (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY) to persist changes.",
};

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function number(formData: FormData, key: string): number | null {
  const raw = text(formData, key);
  if (raw.length === 0) return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

function category(formData: FormData, key: string): Category {
  const value = text(formData, key) as Category;
  return categories.includes(value) ? value : "windows";
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/* ---------------------------------- gallery --------------------------------- */

export async function saveProject(
  _previous: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  if (!isSupabaseConfigured()) return showroomState;
  await requireAdmin("/admin/gallery");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return showroomState;

  const id = text(formData, "id");
  const payload = {
    title: text(formData, "title"),
    category: category(formData, "category"),
    location: text(formData, "location") || null,
    year: number(formData, "year"),
    description: text(formData, "description") || null,
    image_url: text(formData, "image_url"),
    is_published: formData.get("is_published") === "on",
  };

  if (payload.title.length < 2 || payload.image_url.length === 0) {
    return {
      status: "error",
      message: "A title and an image URL are required.",
    };
  }

  const { error } = id
    ? await supabase.from("project_gallery").update(payload).eq("id", id)
    : await supabase.from("project_gallery").insert({
        ...payload,
        sort_order: (await nextSortOrder(supabase)) ?? 1,
      });

  if (error) return { status: "error", message: error.message };

  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  revalidatePath("/");
  return {
    status: "success",
    message: id ? "Project updated." : "Project published.",
  };
}

async function nextSortOrder(
  supabase: NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>,
): Promise<number | null> {
  const { data } = await supabase
    .from("project_gallery")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const current = (data as Pick<GalleryProject, "sort_order"> | null)
    ?.sort_order;
  return typeof current === "number" ? current + 1 : 1;
}

export async function deleteProject(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;
  await requireAdmin("/admin/gallery");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return;

  await supabase
    .from("project_gallery")
    .delete()
    .eq("id", text(formData, "id"));
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
}

/** Swaps `sort_order` with the neighbouring project in the requested direction. */
export async function reorderProject(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;
  await requireAdmin("/admin/gallery");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return;

  const id = text(formData, "id");
  const direction = text(formData, "direction") === "up" ? "up" : "down";

  const { data: current } = await supabase
    .from("project_gallery")
    .select("id, sort_order")
    .eq("id", id)
    .maybeSingle();

  if (!current) return;

  const { data: neighbour } = await supabase
    .from("project_gallery")
    .select("id, sort_order")
    .order("sort_order", { ascending: direction === "down" })
    .filter(
      "sort_order",
      direction === "up" ? "lt" : "gt",
      current.sort_order as number,
    )
    .limit(1)
    .maybeSingle();

  if (!neighbour) return;

  await supabase
    .from("project_gallery")
    .update({ sort_order: neighbour.sort_order })
    .eq("id", current.id);
  await supabase
    .from("project_gallery")
    .update({ sort_order: current.sort_order })
    .eq("id", neighbour.id);

  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
}

/* --------------------------------- products --------------------------------- */

export async function saveProduct(
  _previous: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  if (!isSupabaseConfigured()) return showroomState;
  await requireAdmin("/admin/products");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return showroomState;

  const id = text(formData, "id");
  const name = text(formData, "name");
  const payload = {
    name,
    slug: text(formData, "slug") || slugify(name),
    category: category(formData, "category"),
    summary: text(formData, "summary"),
    description: text(formData, "description"),
    price_from: number(formData, "price_from"),
    currency: text(formData, "currency") || "USD",
    lead_time_weeks: number(formData, "lead_time_weeks"),
    image_url: text(formData, "image_url"),
    materials: text(formData, "materials")
      .split(",")
      .map((material) => material.trim())
      .filter(Boolean),
    is_published: formData.get("is_published") === "on",
  };

  if (payload.name.length < 2 || payload.image_url.length === 0) {
    return {
      status: "error",
      message: "A name and an image URL are required.",
    };
  }

  const { error } = id
    ? await supabase.from("products").update(payload).eq("id", id)
    : await supabase.from("products").insert(payload);

  if (error) return { status: "error", message: error.message };

  revalidatePath("/admin/products");
  revalidatePath("/collection");
  revalidatePath(`/collection/${payload.slug}`);
  return {
    status: "success",
    message: id ? "Piece updated." : "Piece added to the collection.",
  };
}

export async function deleteProduct(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;
  await requireAdmin("/admin/products");

  const supabase = await createSupabaseServerClient();
  if (!supabase) return;

  await supabase.from("products").delete().eq("id", text(formData, "id"));
  revalidatePath("/admin/products");
  revalidatePath("/collection");
}

/* --------------------------------- inquiries -------------------------------- */

const inquiryStatuses: InquiryStatus[] = [
  "new",
  "contacted",
  "scheduled",
  "won",
  "lost",
];

export async function setInquiryStatus(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;
  await requireAdmin("/admin/inquiries");

  const status = text(formData, "status") as InquiryStatus;
  if (!inquiryStatuses.includes(status)) return;

  await updateInquiryStatus(text(formData, "id"), status);
  revalidatePath("/admin/inquiries");
}
