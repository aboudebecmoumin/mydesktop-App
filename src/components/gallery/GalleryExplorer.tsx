"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus } from "lucide-react";
import { GALLERY_CATEGORIES, type CategorySlug } from "@/lib/constants";
import type { ProjectGalleryItem } from "@/lib/types";
import { QuoteModal } from "./QuoteModal";

interface Props {
  items: ProjectGalleryItem[];
  initialConsult?: boolean;
}

export function GalleryExplorer({ items, initialConsult = false }: Props) {
  const [active, setActive] = useState<CategorySlug>("all");
  const [lightbox, setLightbox] = useState<ProjectGalleryItem | null>(null);
  const [quoteFor, setQuoteFor] = useState<string | null>(
    initialConsult ? "Design & On-Site Consultation" : null,
  );
  const [quoteOpen, setQuoteOpen] = useState(initialConsult);

  const filtered = useMemo(
    () =>
      active === "all"
        ? items
        : items.filter((item) => item.category === active),
    [active, items],
  );

  function openQuote(title?: string) {
    setQuoteFor(title ?? null);
    setQuoteOpen(true);
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 pt-32 sm:px-8">
      <p className="text-xs uppercase tracking-[0.4em] text-gold-muted">
        Portfolio
      </p>
      <h1 className="mt-4 max-w-2xl text-balance font-serif text-4xl text-foreground sm:text-6xl">
        Completed Installations
      </h1>

      {/* Filters */}
      <div className="mt-10 flex flex-wrap gap-3">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActive(cat.slug)}
            className={`rounded-full border px-5 py-2 text-sm transition-all ${
              active === cat.slug
                ? "border-gold bg-gold text-background"
                : "border-line text-muted hover:border-gold-muted hover:text-gold"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.button
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              onClick={() => setLightbox(item)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line text-left"
            >
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted">
                  {item.category}
                </p>
                <p className="mt-1 font-serif text-lg text-foreground">
                  {item.title}
                </p>
                {item.location && (
                  <p className="text-xs text-muted">{item.location}</p>
                )}
              </div>
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold-muted/50 bg-background/60 text-gold opacity-0 transition-opacity group-hover:opacity-100">
                <Plus size={16} />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              onClick={() => setLightbox(null)}
            />
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-line bg-background-soft"
            >
              <button
                aria-label="Close"
                onClick={() => setLightbox(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/70 text-foreground hover:text-gold"
              >
                <X size={20} />
              </button>
              <div className="relative aspect-video">
                <Image
                  src={lightbox.image_url}
                  alt={lightbox.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-muted">
                    {lightbox.category}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-foreground">
                    {lightbox.title}
                  </h3>
                  {lightbox.location && (
                    <p className="text-sm text-muted">{lightbox.location}</p>
                  )}
                </div>
                <button
                  onClick={() => openQuote(lightbox.title)}
                  className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-background transition-all hover:bg-amber"
                >
                  Request This Design
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        projectTitle={quoteFor ?? undefined}
      />
    </section>
  );
}
