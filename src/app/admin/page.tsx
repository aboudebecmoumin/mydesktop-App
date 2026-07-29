import type { Metadata } from "next";
import Link from "next/link";
import {
  DashboardShell,
  StatCard,
} from "@/components/dashboard/dashboard-shell";
import { requireAdmin } from "@/lib/auth";
import {
  getAllProductsForAdmin,
  getAllProjectsForAdmin,
} from "@/lib/data/catalog";
import { getInquiries } from "@/lib/data/inquiries";
import { formatDate } from "../account/shared";
import { adminLinks } from "./shared";

export const metadata: Metadata = { title: "Management Portal" };

export default async function AdminOverviewPage() {
  const profile = await requireAdmin("/admin");
  const [projects, products, inquiries] = await Promise.all([
    getAllProjectsForAdmin(),
    getAllProductsForAdmin(),
    getInquiries(),
  ]);

  const newInquiries = inquiries.filter(
    (inquiry) => inquiry.status === "new",
  ).length;

  return (
    <DashboardShell profile={profile} links={adminLinks}>
      <div className="grid gap-6 sm:grid-cols-3">
        <StatCard
          label="Gallery Projects"
          value={String(projects.length)}
          hint={`${projects.filter((p) => p.is_published).length} published`}
        />
        <StatCard
          label="Collection Pieces"
          value={String(products.length)}
          hint={`${products.filter((p) => p.is_published).length} published`}
        />
        <StatCard
          label="New Inquiries"
          value={String(newInquiries)}
          hint={`${inquiries.length} total leads`}
        />
      </div>

      <section className="mt-14">
        <div className="flex items-baseline justify-between border-b border-charcoal-line pb-5">
          <h2 className="text-xl text-bone">Latest Leads</h2>
          <Link
            href="/admin/inquiries"
            className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted hover:text-champagne"
          >
            Manage
          </Link>
        </div>

        <ul className="mt-8 space-y-4">
          {inquiries.slice(0, 5).map((inquiry) => (
            <li
              key={inquiry.id}
              className="surface flex flex-col gap-2 rounded-sm p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm text-bone">
                  {inquiry.full_name}
                  <span className="ml-3 text-xs text-bone-muted">
                    {inquiry.phone}
                  </span>
                </p>
                <p className="mt-2 text-xs text-bone-muted">
                  {formatDate(inquiry.created_at)} · {inquiry.kind} ·{" "}
                  {inquiry.location ?? "Location to confirm"}
                </p>
              </div>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted">
                {inquiry.status}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </DashboardShell>
  );
}
