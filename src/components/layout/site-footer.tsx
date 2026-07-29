import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { categoryLabels, categories } from "@/lib/types";

export function SiteFooter() {
  return (
    <footer className="border-t border-charcoal-line bg-charcoal-raised">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 sm:px-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl text-bone">{site.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-muted">
            {site.description}
          </p>
          <div className="rule-gold mt-8 h-px w-20" />
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-champagne-muted">
            {site.workshop}
          </p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-6 space-y-3 text-sm text-bone-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-champagne">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/account" className="hover:text-champagne">
                Client Portal
              </Link>
            </li>
          </ul>
          <p className="eyebrow mt-10">Disciplines</p>
          <ul className="mt-6 space-y-3 text-sm text-bone-muted">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/gallery?category=${category}`}
                  className="hover:text-champagne"
                >
                  {categoryLabels[category]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Studio</p>
          <ul className="mt-6 space-y-4 text-sm text-bone-muted">
            <li className="flex items-start gap-3">
              <Phone
                className="mt-0.5 size-4 text-champagne-muted"
                aria-hidden
              />
              <a href={site.phoneHref} className="hover:text-champagne">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle
                className="mt-0.5 size-4 text-champagne-muted"
                aria-hidden
              />
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="hover:text-champagne"
              >
                WhatsApp the studio
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 size-4 text-champagne-muted"
                aria-hidden
              />
              <span>{site.address}</span>
            </li>
            <li className="pl-7">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-charcoal-line px-6 py-6 sm:px-10">
        <p className="mx-auto w-full max-w-6xl text-[0.65rem] uppercase tracking-[0.22em] text-bone-muted/70">
          © {new Date().getFullYear()} {site.name} · Architectural Aluminium &
          Bespoke Interiors
        </p>
      </div>
    </footer>
  );
}
