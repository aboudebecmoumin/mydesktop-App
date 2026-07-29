"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MessageSquare, Send, UserRound, X } from "lucide-react";
import { greetingFor } from "@/lib/bot/fallback";
import { site } from "@/lib/site";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What do sliding partitions cost?",
  "Imisa maalmood ayaa qaadata?",
  "Book a site visit",
];

export function KaamilBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: greetingFor("en") },
  ]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadStatus, setLeadStatus] = useState<string | null>(null);
  const [language, setLanguage] = useState<"en" | "so">("en");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending, leadOpen]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || pending) return;

    const nextMessages: Message[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = (await response.json()) as {
        content?: string;
        language?: "en" | "so";
      };
      if (data.language) setLanguage(data.language);
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            data.content ??
            `Please call the studio on ${site.phone} — I could not reach the concierge service.`,
        },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: `I am briefly offline. Reach the studio on ${site.phone} or WhatsApp.`,
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  async function submitLead(formData: FormData) {
    setLeadStatus(null);
    const payload = {
      full_name: String(formData.get("full_name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      location: String(formData.get("location") ?? ""),
      language,
      kind: "chatbot",
      message: messages
        .slice(-6)
        .map((message) => `${message.role}: ${message.content}`)
        .join("\n"),
    };

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setLeadStatus(
        language === "so"
          ? "Fadlan hubi magacaaga iyo lambarkaaga."
          : "Please check the name and phone number.",
      );
      return;
    }

    setLeadOpen(false);
    setLeadStatus(null);
    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content:
          language === "so"
            ? `Mahadsanid ${payload.full_name}. Istuudiyaha ayaa kugu soo wacaya ${payload.phone} si aan booqasho u qorsheyno.`
            : `Thank you, ${payload.full_name}. The studio will call you on ${payload.phone} to arrange your complimentary site visit.`,
      },
    ]);
  }

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed bottom-24 right-4 z-[70] flex h-[30rem] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-sm border border-charcoal-line bg-charcoal-raised shadow-2xl sm:right-6"
            role="dialog"
            aria-label="Kaamil Bot concierge"
          >
            <div className="flex items-center justify-between border-b border-charcoal-line px-5 py-4">
              <div>
                <p className="font-display text-base text-bone">Kaamil Bot</p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-champagne-muted">
                  Somali · English Concierge
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="text-bone-muted transition-colors hover:text-champagne"
              >
                <X className="size-5" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
            >
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`max-w-[85%] rounded-sm px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "ml-auto bg-champagne/15 text-bone"
                      : "border border-charcoal-line bg-charcoal text-bone-muted"
                  }`}
                >
                  {message.content}
                </div>
              ))}

              {pending ? (
                <div className="flex items-center gap-2 text-xs text-bone-muted">
                  <Loader2 className="size-3.5 animate-spin" aria-hidden />
                  {language === "so" ? "Waan qorayaa…" : "Composing…"}
                </div>
              ) : null}

              {messages.length === 1 && !pending ? (
                <div className="flex flex-wrap gap-2 pt-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => send(suggestion)}
                      className="rounded-sm border border-charcoal-line px-3 py-2 text-[0.65rem] text-bone-muted transition-colors hover:border-champagne-muted/60 hover:text-champagne"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              ) : null}

              {leadOpen ? (
                <form
                  action={submitLead}
                  className="space-y-3 rounded-sm border border-champagne-muted/40 bg-charcoal p-4"
                >
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted">
                    {language === "so" ? "Xiriirkaaga" : "Your details"}
                  </p>
                  <input
                    name="full_name"
                    required
                    placeholder={language === "so" ? "Magacaaga" : "Full name"}
                    className="field"
                  />
                  <input
                    name="phone"
                    required
                    inputMode="tel"
                    placeholder={
                      language === "so"
                        ? "Lambarka WhatsApp"
                        : "Phone / WhatsApp"
                    }
                    className="field"
                  />
                  <input
                    name="location"
                    placeholder={language === "so" ? "Goobta" : "Location"}
                    className="field"
                  />
                  {leadStatus ? (
                    <p className="text-xs text-amber-warm">{leadStatus}</p>
                  ) : null}
                  <button
                    type="submit"
                    className="w-full rounded-sm bg-champagne px-4 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-charcoal"
                  >
                    {language === "so" ? "Dir" : "Send to studio"}
                  </button>
                </form>
              ) : null}
            </div>

            <div className="border-t border-charcoal-line px-5 py-4">
              {!leadOpen ? (
                <button
                  type="button"
                  onClick={() => setLeadOpen(true)}
                  className="mb-3 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted transition-colors hover:text-champagne"
                >
                  <UserRound className="size-3.5" aria-hidden />
                  {language === "so" ? "Xogtayda dir" : "Share my details"}
                </button>
              ) : null}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void send(input);
                }}
                className="flex items-center gap-3"
              >
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder={
                    language === "so" ? "Su'aal weydii…" : "Ask a question…"
                  }
                  aria-label="Message Kaamil Bot"
                  className="field"
                />
                <button
                  type="submit"
                  disabled={pending || input.trim().length === 0}
                  aria-label="Send message"
                  className="rounded-sm bg-champagne p-3 text-charcoal transition-colors hover:bg-amber-warm disabled:opacity-50"
                >
                  <Send className="size-4" />
                </button>
              </form>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close Kaamil Bot" : "Chat with Kaamil Bot"}
        className="fixed bottom-6 right-4 z-[70] flex items-center gap-3 rounded-full bg-champagne px-5 py-4 text-charcoal shadow-xl transition-colors hover:bg-amber-warm sm:right-6"
      >
        {open ? (
          <X className="size-5" />
        ) : (
          <>
            <MessageSquare className="size-5" />
            <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em]">
              Kaamil Bot
            </span>
          </>
        )}
      </button>
    </>
  );
}
