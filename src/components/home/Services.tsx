import { PanelsTopLeft, DoorOpen, Armchair, Frame } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SERVICES = [
  {
    icon: Frame,
    title: "Architectural Windows",
    body: "Thermal-break aluminium systems and panoramic glazing engineered for clarity, insulation and longevity.",
  },
  {
    icon: PanelsTopLeft,
    title: "Sliding Partitions",
    body: "Frameless and slim-profile partitions that divide space with quiet, gallery-like elegance.",
  },
  {
    icon: DoorOpen,
    title: "Bespoke Doors",
    body: "Pivot, sliding and entrance doors crafted to make a considered architectural statement.",
  },
  {
    icon: Armchair,
    title: "Custom Furniture",
    body: "Made-to-measure joinery and furniture, tailored to the proportions of your interior.",
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.4em] text-gold-muted">
          Our Craft
        </p>
        <h2 className="mt-4 max-w-2xl text-balance font-serif text-3xl text-foreground sm:text-5xl">
          Precision-Engineered Architectural Solutions
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.08}>
            <div className="group h-full bg-background-soft p-8 transition-colors hover:bg-background">
              <service.icon
                size={30}
                className="text-gold transition-transform group-hover:-translate-y-1"
              />
              <h3 className="mt-6 font-serif text-xl text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
