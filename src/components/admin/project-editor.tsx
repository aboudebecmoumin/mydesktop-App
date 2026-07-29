"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteProject,
  reorderProject,
  saveProject,
} from "@/lib/actions/admin";
import {
  emptyAdminFormState,
  type AdminFormState,
} from "@/lib/actions/form-state";
import { categories, categoryLabels, type GalleryProject } from "@/lib/types";

export function ProjectEditor({ projects }: { projects: GalleryProject[] }) {
  const [editing, setEditing] = useState<GalleryProject | "new" | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between border-b border-charcoal-line pb-5">
        <h2 className="text-xl text-bone">Project Gallery</h2>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 rounded-sm bg-champagne px-5 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-amber-warm"
        >
          <Plus className="size-3.5" aria-hidden />
          Add Project
        </button>
      </div>

      {editing ? (
        <ProjectForm
          project={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}

      <ul className="mt-10 space-y-4">
        {projects.map((project) => (
          <li
            key={project.id}
            className="surface flex flex-col gap-5 rounded-sm p-5 sm:flex-row sm:items-center"
          >
            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-sm sm:w-32">
              <Image
                src={project.image_url}
                alt={project.title}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <p className="text-sm text-bone">{project.title}</p>
              <p className="mt-2 text-xs text-bone-muted">
                {categoryLabels[project.category]} ·{" "}
                {project.location ?? "No location"} · order {project.sort_order}{" "}
                · {project.is_published ? "Published" : "Draft"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <form action={reorderProject}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="direction" value="up" />
                <button
                  type="submit"
                  aria-label={`Move ${project.title} up`}
                  className="rounded-sm border border-charcoal-line p-2.5 text-bone-muted hover:text-champagne"
                >
                  <ArrowUp className="size-3.5" />
                </button>
              </form>
              <form action={reorderProject}>
                <input type="hidden" name="id" value={project.id} />
                <input type="hidden" name="direction" value="down" />
                <button
                  type="submit"
                  aria-label={`Move ${project.title} down`}
                  className="rounded-sm border border-charcoal-line p-2.5 text-bone-muted hover:text-champagne"
                >
                  <ArrowDown className="size-3.5" />
                </button>
              </form>
              <button
                type="button"
                onClick={() => setEditing(project)}
                aria-label={`Edit ${project.title}`}
                className="rounded-sm border border-charcoal-line p-2.5 text-bone-muted hover:text-champagne"
              >
                <Pencil className="size-3.5" />
              </button>
              <form action={deleteProject}>
                <input type="hidden" name="id" value={project.id} />
                <button
                  type="submit"
                  aria-label={`Delete ${project.title}`}
                  className="rounded-sm border border-charcoal-line p-2.5 text-bone-muted hover:text-amber-warm"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectForm({
  project,
  onClose,
}: {
  project: GalleryProject | null;
  onClose: () => void;
}) {
  const [state, formAction, pending] = useActionState<AdminFormState, FormData>(
    saveProject,
    emptyAdminFormState,
  );

  return (
    <form
      action={formAction}
      className="surface mt-8 space-y-4 rounded-sm p-7 sm:p-8"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg text-bone">
          {project ? "Edit Project" : "New Project"}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close editor"
          className="text-bone-muted hover:text-champagne"
        >
          <X className="size-5" />
        </button>
      </div>

      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">Title</span>
          <input
            name="title"
            required
            defaultValue={project?.title ?? ""}
            className="field mt-3"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Category</span>
          <select
            name="category"
            defaultValue={project?.category ?? "windows"}
            className="field mt-3"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="eyebrow">Location</span>
          <input
            name="location"
            defaultValue={project?.location ?? ""}
            className="field mt-3"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Year</span>
          <input
            name="year"
            inputMode="numeric"
            defaultValue={project?.year ?? ""}
            className="field mt-3"
          />
        </label>
      </div>

      <label className="block">
        <span className="eyebrow">Image URL (Supabase Storage or /art/…)</span>
        <input
          name="image_url"
          required
          defaultValue={project?.image_url ?? ""}
          className="field mt-3"
          placeholder="https://<project>.supabase.co/storage/v1/object/public/gallery/…"
        />
      </label>

      <label className="block">
        <span className="eyebrow">Description</span>
        <textarea
          name="description"
          rows={3}
          defaultValue={project?.description ?? ""}
          className="field mt-3 resize-none"
        />
      </label>

      <label className="flex items-center gap-3 text-sm text-bone-muted">
        <input
          type="checkbox"
          name="is_published"
          defaultChecked={project?.is_published ?? true}
          className="size-4 accent-[#d4af37]"
        />
        Published on the public portfolio
      </label>

      {state.status !== "idle" ? (
        <p
          className={`text-sm ${
            state.status === "success" ? "text-champagne" : "text-amber-warm"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-sm bg-champagne px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-amber-warm disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="size-3.5 animate-spin" aria-hidden />
        ) : null}
        {project ? "Save Changes" : "Publish Project"}
      </button>
    </form>
  );
}
