import type { Metadata } from "next";
import { ProductCard } from "@/components/catalog/product-card";
import { ConsultationCta } from "@/components/marketing/consultation-cta";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { getProducts } from "@/lib/data/catalog";
import { categoryLabels, categories } from "@/lib/types";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Signature aluminium systems and bespoke furniture, made to order by Kaamil Workshop.",
};

export default async function CollectionPage() {
  const products = await getProducts();

  return (
    <>
      <Section className="pt-16 md:pt-24">
        <SectionHeading
          eyebrow="The Collection"
          title="Signature Systems & Bespoke Pieces"
          subtitle="Every piece is fabricated to order. Prices are indicative starting points; the specification is fixed after survey."
        />

        {categories.map((category) => {
          const items = products.filter(
            (product) => product.category === category,
          );
          if (items.length === 0) return null;

          return (
            <div key={category} className="mt-20">
              <div className="flex items-baseline justify-between border-b border-charcoal-line pb-5">
                <h3 className="text-xl text-bone">
                  {categoryLabels[category]}
                </h3>
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-bone-muted">
                  {items.length} {items.length === 1 ? "piece" : "pieces"}
                </span>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product, index) => (
                  <Reveal key={product.id} delay={index * 0.05}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </Section>
      <ConsultationCta />
    </>
  );
}
