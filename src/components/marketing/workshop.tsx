import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { copy } from "@/lib/site";

const stages = [
  {
    title: "Measure & Survey",
    body: "Laser survey of every opening before a single profile is cut.",
  },
  {
    title: "Cut & Weld",
    body: "CNC-assisted cutting with welded corners dressed by hand to a seamless line.",
  },
  {
    title: "Finish & Patina",
    body: "Powder-coating and anodising in champagne, bronze and matte graphite.",
  },
  {
    title: "Quality Bench",
    body: "Every leaf cycled and gauged on the bench before it leaves the workshop.",
  },
];

export function Workshop() {
  return (
    <Section className="bg-charcoal-raised">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <Reveal>
          <div className="relative aspect-4/3 overflow-hidden rounded-sm border border-charcoal-line">
            <Image
              src="/art/workshop.svg"
              alt="Kaamil Workshop fabrication bench"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
          </div>
        </Reveal>

        <div>
          <p className="eyebrow">The Workshop</p>
          <h2 className="mt-5 text-3xl leading-tight text-bone sm:text-4xl">
            {copy.workshopHeadline}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-bone-muted">
            Nothing is outsourced. Fabrication, finishing and quality control
            all happen under one roof, which is how we hold tolerances within a
            millimetre across an entire elevation.
          </p>

          <ol className="mt-12 space-y-8">
            {stages.map((stage, index) => (
              <Reveal key={stage.title} delay={index * 0.05}>
                <li className="flex gap-6 border-t border-charcoal-line pt-6">
                  <span className="font-display text-sm text-champagne">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg text-bone">{stage.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-bone-muted">
                      {stage.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
