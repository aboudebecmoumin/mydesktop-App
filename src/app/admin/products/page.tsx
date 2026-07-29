import type { Metadata } from "next";
import { ProductEditor } from "@/components/admin/product-editor";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAdmin } from "@/lib/auth";
import { getAllProductsForAdmin } from "@/lib/data/catalog";
import { adminLinks } from "../shared";

export const metadata: Metadata = { title: "Collection" };

export default async function AdminProductsPage() {
  const profile = await requireAdmin("/admin/products");
  const products = await getAllProductsForAdmin();

  return (
    <DashboardShell profile={profile} links={adminLinks}>
      <ProductEditor products={products} />
    </DashboardShell>
  );
}
