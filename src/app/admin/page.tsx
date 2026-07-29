import Link from "next/link";
import { getAccount } from "@/lib/account";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata = { title: "Admin — Kaamil Interior Decor" };

export default async function AdminPage() {
  const account = await getAccount();

  if (!account.configured) {
    return <AdminDashboard demo />;
  }

  if (!account.email) {
    return (
      <Gate
        title="Admin Access"
        body="Sign in with an administrator account to manage the portfolio."
        cta="Sign In"
        href="/login?redirect=/admin"
      />
    );
  }

  if (account.profile?.role !== "admin") {
    return (
      <Gate
        title="Restricted"
        body="Your account does not have administrator privileges. Contact the workshop to request access."
        cta="Back to Portal"
        href="/dashboard"
      />
    );
  }

  return <AdminDashboard />;
}

function Gate({
  title,
  body,
  cta,
  href,
}: {
  title: string;
  body: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <h1 className="font-serif text-4xl text-foreground">{title}</h1>
      <p className="max-w-sm text-muted">{body}</p>
      <Link
        href={href}
        className="rounded-full bg-gold px-8 py-3 text-sm font-medium text-background hover:bg-amber"
      >
        {cta}
      </Link>
    </div>
  );
}
