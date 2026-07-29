import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { Section, SectionHeading } from "@/components/ui/section";
import { copy, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Consultation",
  description:
    "Book a complimentary design and on-site consultation with Kaamil Interior Decor.",
};

const steps = [
  "We visit your site and laser-measure every opening.",
  "You receive a specification with finishes, glazing and hardware.",
  "A fixed price and installation window are agreed before fabrication.",
];

export default function ConsultationPage() {
  return (
    <Section className="pt-16 md:pt-24">
      <SectionHeading
        eyebrow="Book a Site Visit"
        title={copy.consultationCta}
        subtitle="Tell us where you are and what you are building. Our studio replies within one working day."
      />

      <div className="mt-16 grid gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <div className="surface rounded-sm p-8 sm:p-10">
          <LeadForm kind="consultation" submitLabel="Request Consultation" />
        </div>

        <div>
          <h3 className="text-xl text-bone">How It Works</h3>
          <ol className="mt-8 space-y-6">
            {steps.map((step, index) => (
              <li
                key={step}
                className="flex gap-5 border-t border-charcoal-line pt-5"
              >
                <span className="font-display text-sm text-champagne">
                  0{index + 1}
                </span>
                <p className="text-sm leading-relaxed text-bone-muted">
                  {step}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-12 space-y-5 border-t border-charcoal-line pt-8 text-sm text-bone-muted">
            <p className="flex items-center gap-3">
              <Phone className="size-4 text-champagne-muted" aria-hidden />
              <a href={site.phoneHref} className="hover:text-champagne">
                {site.phone}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <MessageCircle
                className="size-4 text-champagne-muted"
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
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="size-4 text-champagne-muted" aria-hidden />
              {site.address}
            </p>
            <p className="flex items-center gap-3">
              <Clock className="size-4 text-champagne-muted" aria-hidden />
              {site.hours}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
