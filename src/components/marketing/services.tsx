import Link from "next/link";
import {
  ArrowUpRight,
  DoorOpen,
  Frame,
  PanelsTopLeft,
  Sofa,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { copy } from "@/lib/site";
import { categoryLabels } from "@/lib/types";

const services = [
  {
    icon: Frame,
    category: "windows" as const,
    title: categoryLabels.windows,
    body: "Thermally broken frames and structural glazing detailed for glare, heat and coastal air.",
  },
  {
    icon: PanelsTopLeft,
    category: "sliding-partitions" as const,
    title: categoryLabels["sliding-partitions"],
    body: "Acoustic and glazed partitions on suspended tracks that divide space without dividing light.",
  },
  {
    icon: DoorOpen,
    category: "doors" as const,
    title: categoryLabels.doors,
    body: "Pivot entrances and stacking systems balanced to open a six-metre elevation with one hand.",
  },
  {
    icon: Sofa,
    category: "custom-furniture" as const,
    title: categoryLabels["custom-furniture"],
    body: "Bespoke joinery — credenzas, wardrobes, vanities — dimensioned to the room, not the catalogue.",
  },
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Disciplines"
        title={copy.servicesHeadline}
        subtitle={copy.servicesSubline}
      />

      <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-charcoal-line bg-charcoal-line sm:grid-cols-2">
        {services.map((service, index) => (
          <Reveal key={service.category} delay={index * 0.06}>
            <Link
              href={`/gallery?category=${service.category}`}
              className="group flex h-full flex-col bg-charcoal-raised p-10 transition-colors duration-500 hover:bg-charcoal"
            >
              <service.icon
                className="size-6 text-champagne-muted transition-colors group-hover:text-champagne"
                aria-hidden
              />
              <h3 className="mt-8 text-xl text-bone">{service.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-bone-muted">
                {service.body}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-champagne-muted transition-colors group-hover:text-champagne">
                View Work
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
