import type { Metadata } from "next";
import { ProjectEditor } from "@/components/admin/project-editor";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAdmin } from "@/lib/auth";
import { getAllProjectsForAdmin } from "@/lib/data/catalog";
import { adminLinks } from "../shared";

export const metadata: Metadata = { title: "Project Gallery" };

export default async function AdminGalleryPage() {
  const profile = await requireAdmin("/admin/gallery");
  const projects = await getAllProjectsForAdmin();

  return (
    <DashboardShell profile={profile} links={adminLinks}>
      <ProjectEditor projects={projects} />
    </DashboardShell>
  );
}
