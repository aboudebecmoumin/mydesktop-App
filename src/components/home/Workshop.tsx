import { Reveal } from "@/components/Reveal";

const STATS = [
  { value: "15+", label: "Years of Craft" },
  { value: "500+", label: "Installations" },
  { value: "100%", label: "Bespoke" },
];

export function Workshop() {
  return (
    <section id="workshop" className="border-y border-line bg-background-soft">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-28 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-gold-muted">
              The Workshop
            </p>
            <h2 className="mt-4 font-serif text-3xl text-foreground sm:text-5xl">
              Precision Fabrication &amp; Master Craftsmanship
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              Every commission begins on our workshop floor, where seasoned
              craftsmen combine CNC precision with hand-finished detailing. The
              result is architectural work built to exacting tolerances and
              finished to a standard worthy of the spaces it defines.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 gap-6">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <div className="border-l border-gold-muted/40 pl-4">
                  <p className="font-serif text-3xl text-gold sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-muted">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
