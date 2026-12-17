"use client";
import Link from "next/link";
import { FinishPhoto } from "./FinishPhoto";
import { FinishDot } from "./ui";
import { formatPrice, priceFor, REGIONS, type Product } from "@/content/products";
import { useRegion } from "@/lib/region";

export function ProductCard({
  product,
  headingLevel = "h3",
}: {
  product: Product;
  headingLevel?: "h2" | "h3";
}) {
  const { region } = useRegion();
  const { price, region: priceRegion } = priceFor(product, region);
  const finish = product.finishes[0];
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-paper transition-colors hover:border-charcoal">
      <div className="flex h-64 items-center justify-center bg-sand lg:h-72">
        <FinishPhoto
          finish={finish}
          className="h-52 transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transform-none lg:h-60"
          label={`${product.name} vu de dos, finition ${finish.name.toLowerCase()}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
          {product.usage}
        </p>
        <H className="mt-2 font-display text-display-md font-black text-ink">{product.name}</H>
        <p className="mt-2 text-charcoal">{product.tagline}</p>
        <p className="mt-4 flex items-center gap-2 text-small text-muted">
          <FinishDot color={finish.color} accent={finish.accent} />
          {finish.name}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p>
            <span className="font-display text-display-sm font-bold text-ink">
              {formatPrice(price)}
            </span>
            {priceRegion !== region && (
              <span className="block text-small text-muted">Prix {REGIONS[priceRegion].label}</span>
            )}
          </p>
          <Link
            href={`/gamme/${product.slug}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-charcoal px-5 text-[0.95rem] font-semibold text-charcoal after:absolute after:inset-0 hover:bg-charcoal hover:text-paper"
          >
            Découvrir<span className="sr-only"> le {product.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
