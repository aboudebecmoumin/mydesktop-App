import { Truck, Ruler, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    icon: Ruler,
    title: "Measure & Design",
    body: "A complimentary on-site consultation and precise survey inform a tailored design proposal.",
  },
  {
    icon: Sparkles,
    title: "Precision Fabrication",
    body: "Your commission is fabricated in-house to exacting tolerances and hand-finished.",
  },
  {
    icon: Truck,
    title: "White-Glove Installation",
    body: "Seamless turnkey delivery and installation, leaving your space immaculate and ready.",
  },
];

export function Delivery() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.4em] text-gold-muted">
          The Experience
        </p>
        <h2 className="mt-4 max-w-2xl text-balance font-serif text-3xl text-foreground sm:text-5xl">
          Seamless Turnkey Delivery &amp; White-Glove Installation
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-10 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.12}>
            <div className="relative">
              <span className="font-serif text-6xl text-gold/15">
                0{i + 1}
              </span>
              <step.icon size={28} className="-mt-8 text-gold" />
              <h3 className="mt-5 font-serif text-xl text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
