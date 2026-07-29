import Image from "next/image";
import { CalendarCheck, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { copy } from "@/lib/site";

const promises = [
  {
    icon: Truck,
    title: "Protected Transport",
    body: "Panels crated, edge-guarded and delivered on our own vehicles.",
  },
  {
    icon: CalendarCheck,
    title: "Scheduled Install",
    body: "A dated installation window agreed with your contractor or household.",
  },
  {
    icon: Sparkles,
    title: "White-Glove Finish",
    body: "Site cleaned, films removed and hardware adjusted before handover.",
  },
  {
    icon: ShieldCheck,
    title: "Two-Year Care",
    body: "Hardware and finish warranty with an annual adjustment visit.",
  },
];

export function Delivery() {
  return (
    <Section>
      <div className="grid items-center gap-16 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <p className="eyebrow">Delivery & Installation</p>
          <h2 className="mt-5 text-3xl leading-tight text-bone sm:text-4xl">
            {copy.deliveryHeadline}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-bone-muted">
            The last hundred metres matter as much as the fabrication. We manage
            transport, sequencing and installation so your site stays calm and
            your finishes stay pristine.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {promises.map((promise, index) => (
              <Reveal key={promise.title} delay={index * 0.05}>
                <div>
                  <promise.icon
                    className="size-5 text-champagne-muted"
                    aria-hidden
                  />
                  <h3 className="mt-5 text-base text-bone">{promise.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-muted">
                    {promise.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="order-1 md:order-2">
          <div className="relative aspect-3/4 overflow-hidden rounded-sm border border-charcoal-line">
            <Image
              src="/art/delivery.svg"
              alt="White-glove installation of a pivot entrance door"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
