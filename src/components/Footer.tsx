import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-line bg-background-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl text-foreground">{BRAND.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {BRAND.tagline}. Precision fabrication and white-glove installation
            for discerning spaces.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold-muted">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold-muted">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold" />
              <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`}>{BRAND.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold" />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-gold" />
              {BRAND.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6">
        <p className="text-center text-xs text-muted">
          © {new Date().getFullYear()} {BRAND.name}. Crafted with precision.
        </p>
      </div>
    </footer>
  );
}
