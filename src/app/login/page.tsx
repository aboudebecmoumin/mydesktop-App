"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect") ?? "/dashboard";

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const supabase = getSupabaseBrowserClient();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!supabase) {
      setError(
        "Authentication is not configured yet. Add your Supabase keys to enable sign-in.",
      );
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
      router.push(redirect);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-32">
      <div className="w-full max-w-md rounded-3xl border border-line bg-background-soft p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-muted">
          Client Portal
        </p>
        <h1 className="mt-3 font-serif text-3xl text-foreground">
          {mode === "signin" ? "Welcome Back" : "Create Your Account"}
        </h1>

        <form onSubmit={submit} className="mt-8 space-y-4">
          {mode === "signup" && (
            <Input
              label="Full Name"
              value={fullName}
              onChange={setFullName}
              type="text"
            />
          )}
          <Input
            label="Email"
            value={email}
            onChange={setEmail}
            type="email"
            required
          />
          <Input
            label="Password"
            value={password}
            onChange={setPassword}
            type="password"
            required
          />

          {error && <p className="text-sm text-amber">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gold py-3 text-sm font-medium text-background transition-all hover:bg-amber disabled:opacity-60"
          >
            {loading
              ? "Please wait…"
              : mode === "signin"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-6 w-full text-center text-sm text-muted transition-colors hover:text-gold"
        >
          {mode === "signin"
            ? "New client? Create an account"
            : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted">
        {label}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-gold"
      />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
