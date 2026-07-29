"use client";

import { useActionState, useState } from "react";
import { Loader2 } from "lucide-react";
import { signIn, signUp } from "@/lib/actions/auth";
import {
  emptyAuthFormState,
  type AuthFormState,
} from "@/lib/actions/form-state";

export function LoginForm({ next }: { next: string }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(
    mode === "signin" ? signIn : signUp,
    emptyAuthFormState,
  );

  return (
    <div>
      <div className="flex gap-2 border-b border-charcoal-line pb-5">
        {(["signin", "signup"] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setMode(option)}
            aria-pressed={mode === option}
            className={`rounded-sm px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] transition-colors ${
              mode === option
                ? "bg-champagne/10 text-champagne"
                : "text-bone-muted hover:text-bone"
            }`}
          >
            {option === "signin" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      <form action={formAction} className="mt-8 space-y-4">
        <input type="hidden" name="next" value={next} />

        {mode === "signup" ? (
          <>
            <label className="block">
              <span className="eyebrow">Full Name</span>
              <input
                name="full_name"
                required
                autoComplete="name"
                className="field mt-3"
              />
            </label>
            <label className="block">
              <span className="eyebrow">Phone / WhatsApp</span>
              <input
                name="phone"
                required
                inputMode="tel"
                autoComplete="tel"
                className="field mt-3"
              />
            </label>
          </>
        ) : null}

        <label className="block">
          <span className="eyebrow">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field mt-3"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Password</span>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={
              mode === "signin" ? "current-password" : "new-password"
            }
            className="field mt-3"
          />
        </label>

        {state.error ? (
          <p className="text-sm text-amber-warm">{state.error}</p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-champagne px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-amber-warm disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
          ) : null}
          {mode === "signin" ? "Sign In" : "Create Account"}
        </button>
      </form>
    </div>
  );
}
