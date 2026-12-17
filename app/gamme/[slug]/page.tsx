import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Factory, Leaf, Package, RefreshCw, ShieldCheck, Wrench } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductCard } from "@/components/ProductCard";
import { Container, MaybeTbc, SectionTitle, TextLink } from "@/components/ui";
import { MODULE_ORDER, MODULES } from "@/content/catalog";
import { getProduct, products } from "@/content/products";
import { SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name} : ${p.tagline} Smartphone Android modulable fabriqué au Japon. ${p.usage}.`,
    alternates: { canonical: `/gamme/${p.slug}` },
    openGraph: { title: `${p.name} · ZERO ゼロ`, description: p.tagline },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const others = products
    .filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) => Number(b.audience === product.audience) - Number(a.audience === product.audience),
    )
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: `${product.tagline} ${product.description}`,
    brand: { "@type": "Brand", name: "ZERO" },
    color: product.finishes.map((f) => f.name).join(", "),
    url: `${SITE_URL}/gamme/${product.slug}`,
    countryOfOrigin: "JP",
    offers: Object.entries(product.prices).map(([market, price]) => ({
      "@type": "Offer",
      price,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      areaServed: market === "europe" ? "Europe" : "Asie",
      url: `${SITE_URL}/gamme/${product.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="pt-6">
        <nav aria-label="Fil d'Ariane" className="text-small text-muted">
          <ol className="flex gap-2">
            <li>
              <Link href="/gamme" className="hover:underline">
                La gamme
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-charcoal">
              {product.name}
            </li>
          </ol>
        </nav>
      </Container>

      <Container className="py-8 lg:py-12">
        <ProductBuy product={product} />
      </Container>

      {/* Ce qui se remplace */}
      <section
        aria-labelledby="modules-title"
        className="border-t border-line bg-sand py-16 lg:py-24"
      >
        <Container>
          <SectionTitle
            id="modules-title"
            eyebrow="Ce qui se remplace"
            title="Changez un module. Gardez le reste."
          >
            <p>Chaque module se remplace avec l&apos;outil fourni. Aucune soudure, aucune colle.</p>
          </SectionTitle>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MODULE_ORDER.map((m) => (
              <li key={m} className="flex flex-col rounded-card border border-line bg-paper p-6">
                <ModuleIcon id={m} className="text-orange-deep" />
                <h3 className="mt-4 font-display text-display-sm font-bold text-ink">
                  {MODULES[m].name}
                </h3>
                <p className="mt-2 text-[0.95rem] text-charcoal">{MODULES[m].short}</p>
                <p className="mt-2 text-small text-muted">
                  Remplacement : {MODULES[m].replaceTime}
                </p>
                <TextLink
                  href={`/pieces?modele=${product.slug}&module=${m}`}
                  className="mt-auto pt-4"
                >
                  Trouver la pièce
                </TextLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Garantie, services, fabrication */}
      <section aria-labelledby="services-title" className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              id="services-title"
              eyebrow="Garantie et services"
              title="Pensé pour durer."
            />
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <ShieldCheck
                  size={28}
                  strokeWidth={1.5}
                  className="shrink-0 text-orange-deep"
                  aria-hidden
                />
                <div>
                  <h3 className="font-sans text-body font-semibold text-ink">
                    Garantie de 2 à 3 ans
                  </h3>
                  <p className="text-charcoal">
                    Selon le modèle. Pour le {product.name} :{" "}
                    <MaybeTbc value={product.warrantyYears} />.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Wrench
                  size={28}
                  strokeWidth={1.5}
                  className="shrink-0 text-orange-deep"
                  aria-hidden
                />
                <div>
                  <h3 className="font-sans text-body font-semibold text-ink">Réparation</h3>
                  <p className="text-charcoal">
                    Réparez vous-même avec nos tutoriels, ou confiez-nous le téléphone.{" "}
                    <TextLink href="/reparation">Voir la réparation</TextLink>
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <RefreshCw
                  size={28}
                  strokeWidth={1.5}
                  className="shrink-0 text-orange-deep"
                  aria-hidden
                />
                <div>
                  <h3 className="font-sans text-body font-semibold text-ink">Reprise</h3>
                  <p className="text-charcoal">
                    Nous reprenons votre ancien téléphone, toutes marques.{" "}
                    <TextLink href="/reprise">Faire reprendre mon téléphone</TextLink>
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className="rounded-card bg-orange p-8 text-ink lg:p-10">
            <p className="text-small font-semibold uppercase tracking-eyebrow">Fabriqué au Japon</p>
            <h2 className="mt-3 font-display text-display-md font-black text-ink">
              Ce que contient votre {product.name}.
            </h2>
            <ul className="mt-6 space-y-4">
              <li className="flex gap-3">
                <Factory size={24} strokeWidth={1.5} className="shrink-0" aria-hidden />
                Fabrication et assemblage 100 % au Japon.
              </li>
              <li className="flex gap-3">
                <Leaf size={24} strokeWidth={1.5} className="shrink-0" aria-hidden />
                70 à 80 % d&apos;énergies renouvelables dans notre production.
              </li>
              <li className="flex gap-3">
                <RefreshCw size={24} strokeWidth={1.5} className="shrink-0" aria-hidden />
                Matériaux recyclés ou issus d&apos;une filière contrôlée.
              </li>
              <li className="flex gap-3">
                <Package size={24} strokeWidth={1.5} className="shrink-0" aria-hidden />
                Boîte compostable et livret ensemencé de graines de kinmokusei.
              </li>
            </ul>
            <Link
              href="/engagements"
              className="mt-8 inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4"
            >
              Nos engagements
            </Link>
          </div>
        </Container>
      </section>

      {/* Fiche technique */}
      <section aria-labelledby="specs-title" className="border-t border-line py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle id="specs-title" eyebrow="Fiche technique" title="Caractéristiques" />
          </div>
          <dl className="divide-y divide-line border-y border-line lg:col-span-8">
            {[
              { label: "Design", value: product.design },
              { label: "Finition", value: product.finishes.map((f) => f.name).join(", ") },
              ...product.specs,
            ].map((s) => (
              <div key={s.label} className="grid grid-cols-2 gap-4 py-3">
                <dt className="text-muted">{s.label}</dt>
                <dd className="text-charcoal">
                  <MaybeTbc value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Comparer */}
      <section aria-labelledby="compare-title" className="bg-sand py-16 lg:py-24">
        <Container>
          <SectionTitle
            id="compare-title"
            eyebrow="Comparer"
            title="Deux autres façons de garder son téléphone."
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Comparaison du {product.name} avec deux autres modèles
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="py-3 pr-4 text-small font-semibold text-muted">
                    Modèle
                  </th>
                  {[product, ...others].map((p) => (
                    <th
                      key={p.slug}
                      scope="col"
                      className="py-3 pr-4 font-display text-display-sm font-bold text-ink"
                    >
                      {p.slug === product.slug ? (
                        p.name
                      ) : (
                        <Link href={`/gamme/${p.slug}`} className="hover:underline">
                          {p.name}
                        </Link>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Usage", (p: typeof product) => p.usage],
                  [
                    "Marché",
                    (p: typeof product) =>
                      p.markets.map((m) => (m === "europe" ? "Europe" : "Asie")).join(", "),
                  ],
                  [
                    "Prix",
                    (p: typeof product) =>
                      Object.entries(p.prices)
                        .map(([m, v]) => `${v} € (${m === "europe" ? "Europe" : "Asie"})`)
                        .join(" · "),
                  ],
                  ["Point fort", (p: typeof product) => p.tagline],
                  ["Finition", (p: typeof product) => p.finishes[0].name],
                  ["Châssis", () => "Châssis unique ZERO"],
                ].map(([label, get]) => (
                  <tr key={label as string} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pr-4 text-small font-semibold text-muted">
                      {label as string}
                    </th>
                    {[product, ...others].map((p) => (
                      <td key={p.slug} className="py-3 pr-4 text-[0.95rem] text-charcoal">
                        {(get as (p: typeof product) => string)(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle
              id="faq-title"
              eyebrow="Questions"
              title={`Le ${product.name} en questions`}
            />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={product.faq} />
          </div>
        </Container>
      </section>
    </>
  );
}
