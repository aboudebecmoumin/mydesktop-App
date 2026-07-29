"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { categories, categoryLabels, type Category } from "@/lib/types";
import type { GalleryProject } from "@/lib/types";

type Filter = Category | "all";

export function GalleryExplorer({
  projects,
  initialCategory = "all",
}: {
  projects: GalleryProject[];
  initialCategory?: Filter;
}) {
  const [filter, setFilter] = useState<Filter>(initialCategory);
  const [activeId, setActiveId] = useState<string | null>(null);
  // Tracks which project's quote form is open so it resets per project.
  const [quoteFor, setQuoteFor] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter, projects],
  );

  const active = projects.find((project) => project.id === activeId) ?? null;

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {(["all", ...categories] as Filter[]).map((option) => {
          const selected = option === filter;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={selected}
              className={`rounded-sm border px-5 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] transition-colors ${
                selected
                  ? "border-champagne bg-champagne/10 text-champagne"
                  : "border-charcoal-line text-bone-muted hover:border-champagne-muted/60 hover:text-bone"
              }`}
            >
              {option === "all" ? "All Work" : categoryLabels[option]}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.button
              key={project.id}
              layout
              type="button"
              onClick={() => setActiveId(project.id)}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="group relative aspect-4/5 overflow-hidden rounded-sm border border-charcoal-line text-left"
            >
              <Image
                src={project.image_url}
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[0.6rem] uppercase tracking-[0.24em] text-champagne-muted">
                  {categoryLabels[project.category]}
                </p>
                <h3 className="mt-3 text-lg leading-snug text-bone">
                  {project.title}
                </h3>
                {project.location ? (
                  <p className="mt-2 flex items-center gap-2 text-xs text-bone-muted">
                    <MapPin className="size-3" aria-hidden />
                    {project.location}
                    {project.year ? ` · ${project.year}` : ""}
                  </p>
                ) : null}
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <p className="mt-16 text-sm text-bone-muted">
          No installations published in this discipline yet.
        </p>
      ) : null}

      <AnimatePresence>
        {active ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-charcoal/95 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setActiveId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="surface relative my-auto w-full max-w-5xl rounded-sm"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 rounded-sm bg-charcoal/80 p-2 text-bone-muted transition-colors hover:text-champagne"
              >
                <X className="size-5" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative aspect-4/3 md:aspect-auto md:min-h-[28rem]">
                  <Image
                    src={active.image_url}
                    alt={active.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-8 sm:p-10">
                  <p className="eyebrow">{categoryLabels[active.category]}</p>
                  <h3 className="mt-4 text-2xl text-bone sm:text-3xl">
                    {active.title}
                  </h3>
                  {active.location ? (
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-bone-muted">
                      {active.location}
                      {active.year ? ` · ${active.year}` : ""}
                    </p>
                  ) : null}
                  {active.description ? (
                    <p className="mt-6 text-sm leading-relaxed text-bone-muted">
                      {active.description}
                    </p>
                  ) : null}

                  <div className="mt-8">
                    {quoteFor === active.id ? (
                      <LeadForm
                        kind="quote"
                        projectId={active.id}
                        submitLabel="Request Quote"
                        compact
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setQuoteFor(active.id)}
                        className="inline-flex items-center justify-center rounded-sm bg-champagne px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-amber-warm"
                      >
                        Request a Similar Piece
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
