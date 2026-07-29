"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, BRAND } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-line py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl tracking-wide text-foreground">
            Kaamil
          </span>
          <span className="text-[10px] uppercase tracking-[0.32em] text-gold-muted">
            Interior Decor
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/gallery"
            className="rounded-full border border-gold-muted/60 px-5 py-2 text-sm text-gold transition-all hover:bg-gold hover:text-background"
          >
            Request a Quote
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-3 max-w-7xl px-5 md:hidden">
          <div className="flex flex-col gap-1 rounded-2xl border border-line bg-background-soft p-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-muted transition-colors hover:bg-background hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
              className="mt-1 rounded-lg bg-gold px-3 py-3 text-center text-sm font-medium text-background"
            >
              Call {BRAND.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
