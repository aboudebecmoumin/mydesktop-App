import type { Metadata } from "next";
import { GalleryExplorer } from "@/components/gallery/gallery-explorer";
import { ConsultationCta } from "@/components/marketing/consultation-cta";
import { Section, SectionHeading } from "@/components/ui/section";
import { getProjects } from "@/lib/data/catalog";
import { categories, type Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Architectural aluminium glazing, sliding partitions, doors and bespoke furniture delivered by Kaamil Workshop.",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, projects] = await Promise.all([
    searchParams,
    getProjects(),
  ]);

  const initialCategory = categories.includes(category as Category)
    ? (category as Category)
    : "all";

  return (
    <>
      <Section className="pt-16 md:pt-24">
        <SectionHeading
          eyebrow="Portfolio"
          title="Completed Installations"
          subtitle="Filter by discipline, then open any project for detail — and request the same craftsmanship for your own space."
        />
        <div className="mt-14">
          <GalleryExplorer
            projects={projects}
            initialCategory={initialCategory}
          />
        </div>
      </Section>
      <ConsultationCta />
    </>
  );
}
