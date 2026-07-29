"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-link";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-charcoal-line bg-charcoal/95 backdrop-blur"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-display text-lg tracking-wide text-bone">
            Kaamil
          </span>
          <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.3em] text-champagne-muted transition-colors group-hover:text-champagne">
            Interior Decor
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                  active ? "text-champagne" : "text-bone-muted hover:text-bone"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/account"
            className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-bone-muted transition-colors hover:text-bone"
          >
            Client Portal
          </Link>
          <a href={site.phoneHref} className={buttonClasses("outline")}>
            <Phone className="size-3.5" aria-hidden />
            {site.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="text-bone md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 pb-10 pt-4">
              {[...nav, { href: "/account", label: "Client Portal" }].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-sm uppercase tracking-[0.22em] text-bone-muted"
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <a href={site.phoneHref} className={buttonClasses("gold")}>
                <Phone className="size-3.5" aria-hidden />
                {site.phone}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
