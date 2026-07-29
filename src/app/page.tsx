import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/catalog/product-card";
import { ConsultationCta } from "@/components/marketing/consultation-cta";
import { Delivery } from "@/components/marketing/delivery";
import { Hero } from "@/components/marketing/hero";
import { Services } from "@/components/marketing/services";
import { Workshop } from "@/components/marketing/workshop";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { getProducts, getProjects } from "@/lib/data/catalog";
import { GalleryExplorer } from "@/components/gallery/gallery-explorer";

export default async function HomePage() {
  const [products, projects] = await Promise.all([
    getProducts(),
    getProjects(),
  ]);

  return (
    <>
      <Hero />
      <Services />

      <Section className="bg-charcoal-raised">
        <SectionHeading
          eyebrow="Selected Work"
          title="Installations Across Somaliland"
          subtitle="A portfolio of glazing, partitions, entrances and joinery delivered from our own workshop."
        />
        <div className="mt-14">
          <GalleryExplorer projects={projects.slice(0, 6)} />
        </div>
        <Reveal>
          <div className="mt-14">
            <ButtonLink href="/gallery" variant="outline">
              View Full Portfolio
              <ArrowRight className="size-3.5" aria-hidden />
            </ButtonLink>
          </div>
        </Reveal>
      </Section>

      <Workshop />

      <Section>
        <SectionHeading
          eyebrow="The Collection"
          title="Signature Systems & Bespoke Pieces"
          subtitle="Each system is made to order. Request a quote and we specify finishes, glazing and hardware around your drawings."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product, index) => (
            <Reveal key={product.id} delay={index * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-14">
            <ButtonLink href="/collection" variant="outline">
              Browse The Collection
              <ArrowRight className="size-3.5" aria-hidden />
            </ButtonLink>
          </div>
        </Reveal>
      </Section>

      <Delivery />
      <ConsultationCta />
    </>
  );
}
