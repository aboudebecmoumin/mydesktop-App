import Image from "next/image";
import Link from "next/link";
import { categoryLabels, type Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/collection/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-charcoal-line bg-charcoal-raised transition-colors hover:border-champagne-muted/50"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-[0.6rem] uppercase tracking-[0.24em] text-champagne-muted">
          {categoryLabels[product.category]}
        </p>
        <h3 className="mt-4 text-xl leading-snug text-bone">{product.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-bone-muted">
          {product.summary}
        </p>
        <div className="mt-6 flex items-baseline justify-between border-t border-charcoal-line pt-5">
          <span className="text-sm text-bone">
            {product.price_from
              ? `From ${product.currency} ${product.price_from.toLocaleString()}`
              : "Price on application"}
          </span>
          {product.lead_time_weeks ? (
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-bone-muted">
              {product.lead_time_weeks} wk lead
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
