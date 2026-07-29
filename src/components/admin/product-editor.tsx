"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { deleteProduct, saveProduct } from "@/lib/actions/admin";
import {
  emptyAdminFormState,
  type AdminFormState,
} from "@/lib/actions/form-state";
import { categories, categoryLabels, type Product } from "@/lib/types";

export function ProductEditor({ products }: { products: Product[] }) {
  const [editing, setEditing] = useState<Product | "new" | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between border-b border-charcoal-line pb-5">
        <h2 className="text-xl text-bone">Collection</h2>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 rounded-sm bg-champagne px-5 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-amber-warm"
        >
          <Plus className="size-3.5" aria-hidden />
          Add Piece
        </button>
      </div>

      {editing ? (
        <ProductForm
          product={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}

      <ul className="mt-10 space-y-4">
        {products.map((product) => (
          <li
            key={product.id}
            className="surface flex flex-col gap-5 rounded-sm p-5 sm:flex-row sm:items-center"
          >
            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-sm sm:w-32">
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>

            <div className="flex-1">
              <p className="text-sm text-bone">{product.name}</p>
              <p className="mt-2 text-xs text-bone-muted">
                {categoryLabels[product.category]} ·{" "}
                {product.price_from
                  ? `from ${product.currency} ${product.price_from}`
                  : "price on application"}{" "}
                · {product.is_published ? "Published" : "Draft"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(product)}
                aria-label={`Edit ${product.name}`}
                className="rounded-sm border border-charcoal-line p-2.5 text-bone-muted hover:text-champagne"
              >
                <Pencil className="size-3.5" />
              </button>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={product.id} />
                <button
                  type="submit"
                  aria-label={`Delete ${product.name}`}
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

function ProductForm({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [state, formAction, pending] = useActionState<AdminFormState, FormData>(
    saveProduct,
    emptyAdminFormState,
  );

  return (
    <form
      action={formAction}
      className="surface mt-8 space-y-4 rounded-sm p-7 sm:p-8"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg text-bone">
          {product ? "Edit Piece" : "New Piece"}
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

      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">Name</span>
          <input
            name="name"
            required
            defaultValue={product?.name ?? ""}
            className="field mt-3"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Slug (optional)</span>
          <input
            name="slug"
            defaultValue={product?.slug ?? ""}
            className="field mt-3"
            placeholder="auto-generated from the name"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Category</span>
          <select
            name="category"
            defaultValue={product?.category ?? "windows"}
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
          <span className="eyebrow">Currency</span>
          <input
            name="currency"
            defaultValue={product?.currency ?? "USD"}
            className="field mt-3"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Price From</span>
          <input
            name="price_from"
            inputMode="decimal"
            defaultValue={product?.price_from ?? ""}
            className="field mt-3"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Lead Time (weeks)</span>
          <input
            name="lead_time_weeks"
            inputMode="numeric"
            defaultValue={product?.lead_time_weeks ?? ""}
            className="field mt-3"
          />
        </label>
      </div>

      <label className="block">
        <span className="eyebrow">Image URL</span>
        <input
          name="image_url"
          required
          defaultValue={product?.image_url ?? ""}
          className="field mt-3"
        />
      </label>

      <label className="block">
        <span className="eyebrow">Summary</span>
        <input
          name="summary"
          defaultValue={product?.summary ?? ""}
          className="field mt-3"
        />
      </label>

      <label className="block">
        <span className="eyebrow">Description</span>
        <textarea
          name="description"
          rows={4}
          defaultValue={product?.description ?? ""}
          className="field mt-3 resize-none"
        />
      </label>

      <label className="block">
        <span className="eyebrow">Materials (comma separated)</span>
        <input
          name="materials"
          defaultValue={product?.materials.join(", ") ?? ""}
          className="field mt-3"
        />
      </label>

      <label className="flex items-center gap-3 text-sm text-bone-muted">
        <input
          type="checkbox"
          name="is_published"
          defaultChecked={product?.is_published ?? true}
          className="size-4 accent-[#d4af37]"
        />
        Published in the public collection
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
        {product ? "Save Changes" : "Add To Collection"}
      </button>
    </form>
  );
}
