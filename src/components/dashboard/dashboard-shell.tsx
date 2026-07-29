import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/lib/actions/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Profile } from "@/lib/types";

export function DashboardShell({
  profile,
  links,
  children,
}: {
  profile: Profile;
  links: { href: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-10">
      <div className="flex flex-col gap-6 border-b border-charcoal-line pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">
            {profile.role === "admin" ? "Management Portal" : "Client Portal"}
          </p>
          <h1 className="mt-4 text-3xl text-bone">
            {profile.full_name ?? profile.email}
          </h1>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="text-[0.65rem] uppercase tracking-[0.2em] text-bone-muted transition-colors hover:text-champagne"
          >
            Sign Out
          </button>
        </form>
      </div>

      {!isSupabaseConfigured() ? (
        <p className="mt-8 rounded-sm border border-champagne-muted/40 bg-champagne/5 p-5 text-xs leading-relaxed text-bone-muted">
          Showroom mode — Supabase is not connected, so this dashboard shows
          demo records and changes are not saved.
        </p>
      ) : null}

      <nav className="mt-8 flex flex-wrap gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-sm border border-charcoal-line px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.2em] text-bone-muted transition-colors hover:border-champagne-muted/60 hover:text-champagne"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="mt-12">{children}</div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="surface rounded-sm p-7">
      <p className="eyebrow">{label}</p>
      <p className="mt-4 font-display text-3xl text-champagne">{value}</p>
      {hint ? <p className="mt-3 text-xs text-bone-muted">{hint}</p> : null}
    </div>
  );
}
