import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { copy, site } from "@/lib/site";

export function ConsultationCta() {
  return (
    <section className="relative isolate overflow-hidden border-y border-charcoal-line bg-charcoal-raised">
      <div className="ambient-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto w-full max-w-4xl px-6 py-24 text-center sm:px-10 md:py-32">
        <Reveal>
          <p className="eyebrow">No Obligation</p>
          <h2 className="mt-6 text-3xl leading-tight text-bone sm:text-4xl md:text-5xl">
            {copy.consultationCta}
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-bone-muted">
            Share your drawings or simply your openings. We visit, measure and
            return a specification with finishes, lead times and a fixed price.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/consultation">
              Book a Site Visit
              <ArrowRight className="size-3.5" aria-hidden />
            </ButtonLink>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-champagne-muted transition-colors hover:text-champagne"
            >
              <Phone className="size-3.5" aria-hidden />
              {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
