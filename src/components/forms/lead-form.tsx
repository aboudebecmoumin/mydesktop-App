"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import {
  emptyLeadFormState,
  type LeadFormState,
} from "@/lib/actions/form-state";
import { submitLead } from "@/lib/actions/leads";
import type { InquiryKind } from "@/lib/types";

export function LeadForm({
  kind,
  productId,
  projectId,
  submitLabel,
  compact = false,
}: {
  kind: Extract<InquiryKind, "quote" | "consultation">;
  productId?: string;
  projectId?: string;
  submitLabel: string;
  compact?: boolean;
}) {
  const [state, formAction, pending] = useActionState<LeadFormState, FormData>(
    submitLead,
    emptyLeadFormState,
  );

  if (state.status === "success") {
    return (
      <div className="surface rounded-sm p-8 text-center">
        <p className="font-display text-xl text-champagne">Request Received</p>
        <p className="mt-4 text-sm leading-relaxed text-bone-muted">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="kind" value={kind} />
      {productId ? (
        <input type="hidden" name="product_id" value={productId} />
      ) : null}
      {projectId ? (
        <input type="hidden" name="project_id" value={projectId} />
      ) : null}

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <label className="block">
          <span className="eyebrow">Full Name</span>
          <input
            name="full_name"
            required
            autoComplete="name"
            className="field mt-3"
            placeholder="Amina Yusuf"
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
            placeholder="063 6029456"
          />
        </label>
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <label className="block">
          <span className="eyebrow">Location</span>
          <input
            name="location"
            className="field mt-3"
            placeholder="Hargeisa, Jigjiga-Yar"
          />
        </label>
        <label className="block">
          <span className="eyebrow">Preferred Language</span>
          <select name="language" className="field mt-3" defaultValue="en">
            <option value="en">English</option>
            <option value="so">Somali</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="eyebrow">Project Notes</span>
        <textarea
          name="message"
          rows={compact ? 3 : 5}
          className="field mt-3 resize-none"
          placeholder="Openings, dimensions, finishes or timelines you have in mind."
        />
      </label>

      {state.status === "error" ? (
        <p className="text-sm text-amber-warm">{state.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-champagne px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-amber-warm disabled:opacity-60 sm:w-auto"
      >
        {pending ? (
          <Loader2 className="size-3.5 animate-spin" aria-hidden />
        ) : null}
        {submitLabel}
      </button>
    </form>
  );
}
