"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  projectTitle?: string;
}

export function QuoteModal({ open, onClose, projectTitle }: QuoteModalProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          phone: form.get("phone"),
          location: form.get("location"),
          message: projectTitle
            ? `Quote request for: ${projectTitle}. ${form.get("message") ?? ""}`
            : form.get("message"),
          source: "quote",
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="relative w-full max-w-md rounded-3xl border border-line bg-background-soft p-8"
          >
            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-5 top-5 text-muted hover:text-gold"
            >
              <X size={20} />
            </button>

            {status === "done" ? (
              <div className="py-8 text-center">
                <p className="font-serif text-2xl text-gold">Thank you.</p>
                <p className="mt-3 text-sm text-muted">
                  Our design team will be in touch shortly to arrange your
                  complimentary consultation.
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.3em] text-gold-muted">
                  Request a Quote
                </p>
                <h3 className="mt-3 font-serif text-2xl text-foreground">
                  {projectTitle ?? "Design & On-Site Consultation"}
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <Field name="name" label="Full Name" required />
                  <Field
                    name="phone"
                    label="Phone / WhatsApp"
                    type="tel"
                    required
                  />
                  <Field name="location" label="Location" />
                  <div>
                    <label className="text-xs uppercase tracking-widest text-muted">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-gold"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-amber">
                      Something went wrong. Please call us instead.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-full bg-gold py-3 text-sm font-medium text-background transition-all hover:bg-amber disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending…" : "Submit Request"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-gold"
      />
    </div>
  );
}
