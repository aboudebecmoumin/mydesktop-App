import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BRAND } from "@/lib/constants";

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-background-soft px-8 py-16 text-center sm:px-16">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-amber/10 blur-[120px]" />

          <p className="relative text-xs uppercase tracking-[0.4em] text-gold-muted">
            Begin Your Project
          </p>
          <h2 className="relative mx-auto mt-5 max-w-2xl text-balance font-serif text-3xl text-foreground sm:text-5xl">
            Complimentary Design &amp; On-Site Consultation
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-base text-muted">
            Share your vision and our team will craft an architectural solution
            tailored to your space.
          </p>

          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/gallery?consult=1"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-medium text-background transition-all hover:bg-amber"
            >
              Book a Consultation
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-gold-muted/50 px-8 py-4 text-sm text-foreground transition-all hover:border-gold hover:text-gold"
            >
              WhatsApp {BRAND.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
