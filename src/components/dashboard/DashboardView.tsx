"use client";

import { useState } from "react";
import {
  Package,
  Bookmark,
  FileText,
  CalendarCheck,
  ExternalLink,
} from "lucide-react";
import type { LeadInquiry } from "@/lib/types";

interface OrderRow {
  id: string;
  reference: string;
  summary: string | null;
  total: number;
  status: string;
  invoice_url: string | null;
  created_at: string;
}

interface Props {
  email: string | null;
  name: string;
  orders: OrderRow[];
  consultations: LeadInquiry[];
  demo?: boolean;
}

const DEMO_ORDERS: OrderRow[] = [
  {
    id: "d1",
    reference: "KML-4A9F2C10",
    summary: "Panoramic aluminium window system — living room",
    total: 2400,
    status: "in_production",
    invoice_url: "#",
    created_at: "2025-02-10",
  },
  {
    id: "d2",
    reference: "KML-77B10E4A",
    summary: "Bespoke walnut media console",
    total: 1150,
    status: "delivered",
    invoice_url: "#",
    created_at: "2025-01-04",
  },
];

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber/15 text-amber",
  in_production: "bg-gold/15 text-gold",
  delivered: "bg-emerald-500/15 text-emerald-400",
  cancelled: "bg-red-500/15 text-red-400",
  new: "bg-amber/15 text-amber",
  contacted: "bg-gold/15 text-gold",
  won: "bg-emerald-500/15 text-emerald-400",
  lost: "bg-red-500/15 text-red-400",
};

const TABS = [
  { id: "orders", label: "Orders", icon: Package },
  { id: "designs", label: "Saved Designs", icon: Bookmark },
  { id: "invoices", label: "Invoices", icon: FileText },
  { id: "consultations", label: "Consultations", icon: CalendarCheck },
] as const;

export function DashboardView({
  email,
  name,
  orders,
  consultations,
  demo,
}: Props) {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("orders");
  const rows = demo ? DEMO_ORDERS : orders;

  return (
    <div className="mx-auto max-w-6xl px-5 pb-28 pt-32 sm:px-8">
      <p className="text-xs uppercase tracking-[0.4em] text-gold-muted">
        Client Portal
      </p>
      <h1 className="mt-3 font-serif text-4xl text-foreground">
        Welcome, {name}
      </h1>
      {email && <p className="mt-1 text-sm text-muted">{email}</p>}
      {demo && (
        <p className="mt-4 rounded-xl border border-line bg-background-soft px-4 py-3 text-sm text-muted">
          Preview mode — connect Supabase to display live orders and
          consultation status for signed-in clients.
        </p>
      )}

      <div className="mt-10 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition-all ${
              tab === t.id
                ? "border-gold bg-gold text-background"
                : "border-line text-muted hover:border-gold-muted hover:text-gold"
            }`}
          >
            <t.icon size={15} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "orders" && <OrdersList rows={rows} />}
        {tab === "designs" && (
          <EmptyState
            icon={Bookmark}
            title="No saved designs yet"
            body="Save projects from the portfolio to revisit them here."
          />
        )}
        {tab === "invoices" && <InvoicesList rows={rows} />}
        {tab === "consultations" && (
          <ConsultationsList items={consultations} demo={demo} />
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wide ${
        STATUS_STYLES[status] ?? "bg-line text-muted"
      }`}
    >
      {status.replace("_", " ")}
    </span>
  );
}

function OrdersList({ rows }: { rows: OrderRow[] }) {
  if (rows.length === 0)
    return (
      <EmptyState
        icon={Package}
        title="No orders yet"
        body="Your commissioned projects will appear here."
      />
    );
  return (
    <div className="space-y-3">
      {rows.map((o) => (
        <div
          key={o.id}
          className="flex flex-col gap-3 rounded-2xl border border-line bg-background-soft p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs text-gold-muted">{o.reference}</p>
            <p className="mt-1 text-foreground">{o.summary}</p>
            <p className="mt-1 text-sm text-muted">
              ${o.total.toLocaleString()}
            </p>
          </div>
          <StatusBadge status={o.status} />
        </div>
      ))}
    </div>
  );
}

function InvoicesList({ rows }: { rows: OrderRow[] }) {
  const withInvoice = rows.filter((r) => r.invoice_url);
  if (withInvoice.length === 0)
    return (
      <EmptyState
        icon={FileText}
        title="No invoices available"
        body="Invoices are issued once a project is confirmed."
      />
    );
  return (
    <div className="space-y-3">
      {withInvoice.map((o) => (
        <div
          key={o.id}
          className="flex items-center justify-between rounded-2xl border border-line bg-background-soft p-5"
        >
          <div>
            <p className="font-mono text-xs text-gold-muted">{o.reference}</p>
            <p className="mt-1 text-sm text-foreground">
              ${o.total.toLocaleString()}
            </p>
          </div>
          <a
            href={o.invoice_url ?? "#"}
            className="inline-flex items-center gap-2 rounded-full border border-gold-muted/50 px-4 py-2 text-sm text-gold hover:bg-gold hover:text-background"
          >
            View <ExternalLink size={14} />
          </a>
        </div>
      ))}
    </div>
  );
}

function ConsultationsList({
  items,
  demo,
}: {
  items: LeadInquiry[];
  demo?: boolean;
}) {
  const data =
    demo || items.length === 0
      ? [
          {
            id: "c1",
            name: "On-Site Survey",
            location: "Hargeisa",
            status: "contacted",
            created_at: "2025-02-01",
          } as LeadInquiry,
        ]
      : items;
  return (
    <div className="space-y-3">
      {data.map((c) => (
        <div
          key={c.id}
          className="flex items-center justify-between rounded-2xl border border-line bg-background-soft p-5"
        >
          <div>
            <p className="text-foreground">{c.name}</p>
            {c.location && <p className="text-sm text-muted">{c.location}</p>}
          </div>
          <StatusBadge status={c.status} />
        </div>
      ))}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Package;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-background-soft p-12 text-center">
      <Icon size={28} className="mx-auto text-gold-muted" />
      <p className="mt-4 font-serif text-xl text-foreground">{title}</p>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </div>
  );
}
