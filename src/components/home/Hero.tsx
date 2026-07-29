"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background imagery + gradient overlays */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        {/* Ambient lighting highlight */}
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-gold/20 blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs uppercase tracking-[0.4em] text-gold-muted"
        >
          {BRAND.workshop} · {BRAND.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-6 max-w-4xl text-balance font-serif text-4xl leading-[1.1] text-foreground sm:text-6xl lg:text-7xl"
        >
          Architectural Aluminium &{" "}
          <span className="gold-gradient-text">Bespoke Interior</span>{" "}
          Craftsmanship
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
        >
          Precision-engineered architectural solutions tailored for modern
          living — from panoramic glazing to made-to-measure furniture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/gallery"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-medium text-background transition-all hover:bg-amber"
          >
            Explore the Portfolio
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/gallery?consult=1"
            className="inline-flex items-center justify-center rounded-full border border-gold-muted/50 px-8 py-4 text-sm text-foreground transition-all hover:border-gold hover:text-gold"
          >
            Complimentary Design &amp; On-Site Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
