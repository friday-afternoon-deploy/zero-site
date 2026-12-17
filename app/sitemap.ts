import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { pages } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const excluded = ["/panier"];
  return [
    ...pages
      .filter((p) => !excluded.includes(p.href))
      .map((p) => ({
        url: `${SITE_URL}${p.href === "/" ? "" : p.href}`,
        changeFrequency: "monthly" as const,
        priority: p.href === "/" ? 1 : 0.7,
      })),
    ...products.map((p) => ({
      url: `${SITE_URL}/gamme/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
