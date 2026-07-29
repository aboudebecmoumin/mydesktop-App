import { getGallery } from "@/lib/data";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";

export const metadata = {
  title: "Portfolio — Kaamil Interior Decor",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ consult?: string }>;
}) {
  const [items, params] = await Promise.all([getGallery(), searchParams]);
  return (
    <GalleryExplorer items={items} initialConsult={params.consult === "1"} />
  );
}
