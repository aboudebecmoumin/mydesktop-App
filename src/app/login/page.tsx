import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { Section } from "@/components/ui/section";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Client Portal",
  description: "Sign in to track orders, invoices and consultations.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <Section className="pt-20 md:pt-28">
      <div className="mx-auto max-w-md">
        <p className="eyebrow text-center">Client Portal</p>
        <h1 className="mt-5 text-center text-3xl text-bone">
          Your Projects, In One Place
        </h1>
        <p className="mt-5 text-center text-sm leading-relaxed text-bone-muted">
          Track fabrication, invoices, saved designs and consultation status.
        </p>

        {!isSupabaseConfigured() ? (
          <p className="mt-8 rounded-sm border border-champagne-muted/40 bg-champagne/5 p-5 text-xs leading-relaxed text-bone-muted">
            Supabase is not connected in this environment, so the dashboards are
            open in read-only showroom mode with demo content.
          </p>
        ) : null}

        <div className="surface mt-10 rounded-sm p-8">
          <LoginForm next={next ?? "/account"} />
        </div>
      </div>
    </Section>
  );
}
