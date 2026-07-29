import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { Section } from "@/components/ui/section";
import { getProductBySlug, getProducts } from "@/lib/data/catalog";
import { ProductCard } from "@/components/catalog/product-card";
import { categoryLabels } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Piece Not Found" };

  return { title: product.name, description: product.summary };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, products] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);

  if (!product) notFound();

  const related = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 3);

  return (
    <>
      <Section className="pt-12 md:pt-20">
        <Link
          href="/collection"
          className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-bone-muted transition-colors hover:text-champagne"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          The Collection
        </Link>

        <div className="mt-10 grid gap-14 md:grid-cols-2">
          <div className="relative aspect-4/5 overflow-hidden rounded-sm border border-charcoal-line">
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="eyebrow">{categoryLabels[product.category]}</p>
            <h1 className="mt-5 text-3xl leading-tight text-bone sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-bone-muted">
              {product.description}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-charcoal-line py-8">
              <div>
                <dt className="eyebrow">Investment</dt>
                <dd className="mt-3 text-lg text-bone">
                  {product.price_from
                    ? `From ${product.currency} ${product.price_from.toLocaleString()}`
                    : "On application"}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Lead Time</dt>
                <dd className="mt-3 text-lg text-bone">
                  {product.lead_time_weeks
                    ? `${product.lead_time_weeks} weeks`
                    : "By programme"}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="eyebrow">Materials</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {product.materials.map((material) => (
                    <span
                      key={material}
                      className="rounded-sm border border-charcoal-line px-3 py-1.5 text-xs text-bone-muted"
                    >
                      {material}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <h2 className="text-xl text-bone">Request a Quote</h2>
              <p className="mt-3 text-sm leading-relaxed text-bone-muted">
                Share your openings and we return a fixed specification with
                finishes and dates.
              </p>
              <div className="mt-8">
                <LeadForm
                  kind="quote"
                  productId={product.id}
                  submitLabel="Request Quote"
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 ? (
        <Section className="bg-charcoal-raised">
          <h2 className="text-2xl text-bone">
            More In {categoryLabels[product.category]}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
