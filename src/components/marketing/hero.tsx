import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { copy, site } from "@/lib/site";

const marks = [
  { value: "18 yrs", label: "Fabrication Experience" },
  { value: "240+", label: "Installations Delivered" },
  { value: "In-House", label: "Workshop & Finishing" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/art/hero.svg"
        alt="Architectural aluminium partition installation by Kaamil Workshop"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/85 to-charcoal" />
      <div className="ambient-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-28 sm:px-10 md:pb-36 md:pt-44">
        <Reveal>
          <p className="eyebrow">{site.workshop}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-7 max-w-3xl text-[2.35rem] leading-[1.12] text-bone sm:text-5xl md:text-6xl">
            {copy.heroHeadline}
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-bone-muted sm:text-lg">
            {copy.heroSubline}
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="/consultation">
              {copy.consultationCta}
              <ArrowRight className="size-3.5" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/gallery" variant="outline">
              View Portfolio
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <dl className="mt-20 grid max-w-2xl grid-cols-1 gap-8 border-t border-charcoal-line pt-10 sm:grid-cols-3">
            {marks.map((mark) => (
              <div key={mark.label}>
                <dt className="font-display text-2xl text-champagne">
                  {mark.value}
                </dt>
                <dd className="mt-2 text-[0.7rem] uppercase tracking-[0.22em] text-bone-muted">
                  {mark.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
