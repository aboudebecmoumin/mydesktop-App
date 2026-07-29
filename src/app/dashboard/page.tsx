import Link from "next/link";
import { getAccount } from "@/lib/account";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { DashboardView } from "@/components/dashboard/DashboardView";
import type { LeadInquiry } from "@/lib/types";

export const metadata = { title: "Client Portal — Kaamil Interior Decor" };

interface OrderRow {
  id: string;
  reference: string;
  summary: string | null;
  total: number;
  status: string;
  invoice_url: string | null;
  created_at: string;
}

export default async function DashboardPage() {
  const account = await getAccount();

  // Not configured -> render a showcase portal with demo content.
  if (!account.configured) {
    return <DashboardView demo email={null} name="Guest" orders={[]} consultations={[]} />;
  }

  if (!account.email) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
        <h1 className="font-serif text-4xl text-foreground">Client Portal</h1>
        <p className="max-w-sm text-muted">
          Sign in to view your orders, saved designs and consultation status.
        </p>
        <Link
          href="/login?redirect=/dashboard"
          className="rounded-full bg-gold px-8 py-3 text-sm font-medium text-background hover:bg-amber"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const supabase = await getSupabaseServerClient();
  const [{ data: orders }, { data: consultations }] = await Promise.all([
    supabase!
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase!
      .from("lead_inquiries")
      .select("*")
      .eq("source", "consultation")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <DashboardView
      email={account.email}
      name={account.profile?.full_name ?? account.email}
      orders={(orders as OrderRow[]) ?? []}
      consultations={(consultations as LeadInquiry[]) ?? []}
    />
  );
}
