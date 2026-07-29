import type { Metadata } from "next";
import Image from "next/image";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireProfile } from "@/lib/auth";
import { getMySavedDesigns } from "@/lib/data/account";
import { accountLinks, formatDate } from "../shared";

export const metadata: Metadata = { title: "Saved Designs" };

export default async function SavedDesignsPage() {
  const profile = await requireProfile("/account/designs");
  const designs = await getMySavedDesigns(profile.id);

  return (
    <DashboardShell profile={profile} links={accountLinks}>
      <h2 className="border-b border-charcoal-line pb-5 text-xl text-bone">
        Saved Designs
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {designs.map((design) => (
          <article
            key={design.id}
            className="overflow-hidden rounded-sm border border-charcoal-line bg-charcoal-raised"
          >
            {design.image_url ? (
              <div className="relative aspect-4/3">
                <Image
                  src={design.image_url}
                  alt={design.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
            <div className="p-6">
              <p className="text-sm text-bone">{design.title}</p>
              {design.notes ? (
                <p className="mt-3 text-xs leading-relaxed text-bone-muted">
                  {design.notes}
                </p>
              ) : null}
              <p className="mt-5 text-[0.6rem] uppercase tracking-[0.2em] text-bone-muted/70">
                Saved {formatDate(design.created_at)}
              </p>
            </div>
          </article>
        ))}

        {designs.length === 0 ? (
          <p className="text-sm text-bone-muted">
            Nothing saved yet — request a quote to start a design file.
          </p>
        ) : null}
      </div>
    </DashboardShell>
  );
}
