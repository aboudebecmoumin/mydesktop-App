"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Images,
  Package,
  Inbox,
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
} from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import { SAMPLE_GALLERY } from "@/lib/sampleData";
import type {
  ProjectGalleryItem,
  LeadInquiry,
  ProjectCategory,
} from "@/lib/types";

const TABS = [
  { id: "gallery", label: "Project Gallery", icon: Images },
  { id: "products", label: "Products", icon: Package },
  { id: "inquiries", label: "Inquiries", icon: Inbox },
] as const;

const CATEGORIES = GALLERY_CATEGORIES.filter((c) => c.slug !== "all");

export function AdminDashboard({ demo }: { demo?: boolean }) {
  const supabase = getSupabaseBrowserClient();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("gallery");

  return (
    <div className="mx-auto max-w-6xl px-5 pb-28 pt-32 sm:px-8">
      <p className="text-xs uppercase tracking-[0.4em] text-gold-muted">
        Management Portal
      </p>
      <h1 className="mt-3 font-serif text-4xl text-foreground">
        Admin Dashboard
      </h1>
      {demo && (
        <p className="mt-4 rounded-xl border border-line bg-background-soft px-4 py-3 text-sm text-muted">
          Preview mode — connect Supabase and sign in as an admin to enable
          live editing. Actions below are disabled.
        </p>
      )}

      <div className="mt-10 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition-all ${
              tab === t.id
                ? "border-gold bg-gold text-background"
                : "border-line text-muted hover:border-gold-muted hover:text-gold"
            }`}
          >
            <t.icon size={15} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "gallery" && (
          <GalleryManager supabase={supabase} demo={demo} />
        )}
        {tab === "products" && <Placeholder label="products" demo={demo} />}
        {tab === "inquiries" && (
          <InquiriesManager supabase={supabase} demo={demo} />
        )}
      </div>
    </div>
  );
}

type SB = ReturnType<typeof getSupabaseBrowserClient>;

function GalleryManager({ supabase, demo }: { supabase: SB; demo?: boolean }) {
  const [items, setItems] = useState<ProjectGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    category: "windows" as ProjectCategory,
    image_url: "",
    location: "",
  });

  const load = useCallback(async () => {
    if (!supabase) {
      setItems(SAMPLE_GALLERY);
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from("project_gallery")
      .select("*")
      .order("sort_order", { ascending: true });
    setItems((data as ProjectGalleryItem[]) ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    const sort_order = items.length + 1;
    const { error } = await supabase
      .from("project_gallery")
      .insert({ ...form, sort_order, is_published: true });
    if (!error) {
      setForm({ title: "", category: "windows", image_url: "", location: "" });
      load();
    }
  }

  async function remove(id: string) {
    if (!supabase) return;
    await supabase.from("project_gallery").delete().eq("id", id);
    load();
  }

  async function togglePublish(item: ProjectGalleryItem) {
    if (!supabase) return;
    await supabase
      .from("project_gallery")
      .update({ is_published: !item.is_published })
      .eq("id", item.id);
    load();
  }

  async function reorder(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const a = items[index];
    const b = items[target];
    if (!supabase) return;
    await Promise.all([
      supabase
        .from("project_gallery")
        .update({ sort_order: b.sort_order })
        .eq("id", a.id),
      supabase
        .from("project_gallery")
        .update({ sort_order: a.sort_order })
        .eq("id", b.id),
    ]);
    load();
  }

  return (
    <div>
      {!demo && (
        <form
          onSubmit={add}
          className="grid gap-3 rounded-2xl border border-line bg-background-soft p-5 sm:grid-cols-2"
        >
          <input
            required
            placeholder="Project title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none focus:border-gold"
          />
          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value as ProjectCategory })
            }
            className="rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none focus:border-gold"
          >
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Image URL"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            className="rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none focus:border-gold"
          />
          <input
            placeholder="Location (optional)"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none focus:border-gold"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold py-3 text-sm font-medium text-background hover:bg-amber sm:col-span-2"
          >
            <Plus size={16} /> Add Project
          </button>
        </form>
      )}

      <div className="mt-6 space-y-3">
        {loading && <p className="text-sm text-muted">Loading…</p>}
        {!loading && items.length === 0 && (
          <p className="text-sm text-muted">No projects yet.</p>
        )}
        {items.map((item, i) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-2xl border border-line bg-background-soft p-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image_url}
              alt={item.title}
              className="h-14 w-14 flex-shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-foreground">{item.title}</p>
              <p className="text-xs uppercase tracking-widest text-gold-muted">
                {item.category}
                {item.location ? ` · ${item.location}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <IconBtn
                disabled={demo}
                onClick={() => reorder(i, -1)}
                title="Move up"
              >
                <ArrowUp size={16} />
              </IconBtn>
              <IconBtn
                disabled={demo}
                onClick={() => reorder(i, 1)}
                title="Move down"
              >
                <ArrowDown size={16} />
              </IconBtn>
              <IconBtn
                disabled={demo}
                onClick={() => togglePublish(item)}
                title={item.is_published ? "Unpublish" : "Publish"}
              >
                {item.is_published ? <Eye size={16} /> : <EyeOff size={16} />}
              </IconBtn>
              <IconBtn
                disabled={demo}
                onClick={() => remove(item.id)}
                title="Delete"
                danger
              >
                <Trash2 size={16} />
              </IconBtn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InquiriesManager({ supabase, demo }: { supabase: SB; demo?: boolean }) {
  const [leads, setLeads] = useState<LeadInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!supabase) {
      setLeads([]);
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from("lead_inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    setLeads((data as LeadInquiry[]) ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  async function setStatus(id: string, status: LeadInquiry["status"]) {
    if (!supabase) return;
    await supabase.from("lead_inquiries").update({ status }).eq("id", id);
    load();
  }

  if (demo)
    return (
      <p className="rounded-2xl border border-dashed border-line bg-background-soft p-12 text-center text-sm text-muted">
        Captured leads from the quote form and Kaamil Bot appear here once
        Supabase is connected.
      </p>
    );

  return (
    <div className="space-y-3">
      {loading && <p className="text-sm text-muted">Loading…</p>}
      {!loading && leads.length === 0 && (
        <p className="text-sm text-muted">No inquiries yet.</p>
      )}
      {leads.map((lead) => (
        <div
          key={lead.id}
          className="rounded-2xl border border-line bg-background-soft p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-foreground">{lead.name}</p>
              <p className="text-sm text-muted">
                {[lead.phone, lead.location].filter(Boolean).join(" · ")}
              </p>
              {lead.message && (
                <p className="mt-2 text-sm text-muted">{lead.message}</p>
              )}
            </div>
            <span className="rounded-full bg-gold/10 px-3 py-1 text-[11px] uppercase tracking-wide text-gold">
              {lead.source}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["new", "contacted", "won", "lost"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(lead.id, s)}
                className={`rounded-full border px-3 py-1 text-xs capitalize transition-colors ${
                  lead.status === s
                    ? "border-gold bg-gold text-background"
                    : "border-line text-muted hover:text-gold"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Placeholder({ label, demo }: { label: string; demo?: boolean }) {
  return (
    <p className="rounded-2xl border border-dashed border-line bg-background-soft p-12 text-center text-sm text-muted">
      {demo
        ? `Connect Supabase to manage ${label}.`
        : `Manage ${label} here — same CRUD pattern as the gallery, backed by the products table.`}
    </p>
  );
}

function IconBtn({
  children,
  onClick,
  title,
  danger,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
  danger?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-line transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        danger
          ? "text-red-400 hover:border-red-400/50 hover:bg-red-500/10"
          : "text-muted hover:border-gold-muted hover:text-gold"
      }`}
    >
      {children}
    </button>
  );
}
