"use client";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { useState } from "react";
import { FinishPhoto } from "./FinishPhoto";
import { Button, Eyebrow, FinishDot, MaybeTbc, cx } from "./ui";
import { formatPrice, priceFor, REGIONS, type Finish, type Product } from "@/content/products";
import { useCart } from "@/lib/cart";
import { useRegion } from "@/lib/region";
import { images, profileImages } from "@/content/images";

const VIEWS = ["Dos", "Écran", "Profil", "Modules"] as const;
type View = (typeof VIEWS)[number];

function Profile({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 480" className="h-full w-auto" aria-hidden>
      <rect x="44" y="6" width="32" height="468" rx="14" fill={color} />
      <rect x="50" y="6" width="20" height="468" rx="8" fill="#211D1A" opacity="0.35" />
      <rect x="76" y="110" width="5" height="50" rx="2" fill="#5C534A" />
      <rect x="76" y="180" width="5" height="30" rx="2" fill="#5C534A" />
      <rect x="30" y="30" width="14" height="80" rx="5" fill="#1A1715" />
    </svg>
  );
}

const GALLERY_SIZES = "(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 100vw";

function Gallery({ product, finish }: { product: Product; finish: Finish }) {
  const [view, setView] = useState<View>("Dos");
  const profile = profileImages[finish.id];
  const illustrated = view === "Profil" && !profile;
  return (
    <div>
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-card bg-sand p-8 lg:aspect-[4/5]">
        {view === "Dos" && (
          <FinishPhoto
            finish={finish}
            className="h-[92%]"
            sizes="(min-width: 1024px) 360px, 60vw"
            priority
            label={`${product.name} vu de dos, finition ${finish.name.toLowerCase()}`}
          />
        )}
        {view === "Écran" && (
          <Image
            src={images.ecranPortrait.src}
            alt={`${product.name} : ${images.ecranPortrait.alt}`}
            fill
            sizes={GALLERY_SIZES}
            className="object-cover"
          />
        )}
        {view === "Profil" &&
          (profile?.src ? (
            <Image
              src={profile.src}
              alt={`${product.name} : ${profile.alt}`}
              fill
              sizes={GALLERY_SIZES}
              className="object-cover"
            />
          ) : (
            <div role="img" aria-label={`${product.name} vu de profil`} className="h-[88%]">
              <Profile color={finish.color} />
            </div>
          ))}
        {view === "Modules" && (
          <Image
            src={images.modules.src}
            alt={`${product.name} : ${images.modules.alt}`}
            fill
            sizes={GALLERY_SIZES}
            className="object-contain"
          />
        )}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Choisir la vue">
        {VIEWS.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={cx(
              "min-h-[44px] rounded-full border text-[0.95rem] font-medium",
              view === v
                ? "border-ink bg-ink text-paper"
                : "border-line text-charcoal hover:border-charcoal",
            )}
          >
            {v}
          </button>
        ))}
      </div>
      {illustrated && (
        <p className="mt-3 text-small text-muted">
          Vue de profil de cette finition : illustration en attendant la photo.
        </p>
      )}
      {view === "Modules" && (
        <p className="mt-3 text-small text-muted">Modules photographiés sur la finition sable.</p>
      )}
    </div>
  );
}

export function ProductBuy({ product }: { product: Product }) {
  const { region, setRegion } = useRegion();
  const { add } = useCart();
  const [finishId, setFinishId] = useState(product.finishes[0].id);
  const [added, setAdded] = useState(false);
  const finish = product.finishes.find((f) => f.id === finishId) ?? product.finishes[0];
  const { price, region: priceRegion } = priceFor(product, region);
  const available = product.markets.includes(region);

  const onAdd = () => {
    add({
      id: `${product.slug}-${finish.id}-${priceRegion}`,
      kind: "telephone",
      name: product.name,
      detail: `${finish.name} · ${REGIONS[priceRegion].label}`,
      price,
      href: `/gamme/${product.slug}`,
    });
    setAdded(true);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <Gallery product={product} finish={finish} />
      </div>
      <div className="lg:col-span-5 lg:pt-4">
        <Eyebrow>{product.usage}</Eyebrow>
        <h1 className="mt-3 font-display text-display-xl font-black text-ink">{product.name}</h1>
        <p className="mt-4 text-[1.1875rem] text-charcoal">{product.tagline}</p>
        <p className="mt-4 text-charcoal">{product.description}</p>

        <fieldset className="mt-8">
          <legend className="text-small font-semibold uppercase tracking-eyebrow text-muted">
            Finition
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.finishes.map((f) => (
              <label
                key={f.id}
                className={cx(
                  "flex min-h-[48px] cursor-pointer items-center gap-3 rounded-full border px-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange-deep",
                  f.id === finishId ? "border-ink" : "border-line",
                )}
              >
                <input
                  type="radio"
                  name="finish"
                  value={f.id}
                  checked={f.id === finishId}
                  onChange={() => setFinishId(f.id)}
                  className="sr-only"
                />
                <FinishDot color={f.color} accent={f.accent} />
                <span className="text-[0.95rem]">{f.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 border-t border-line pt-6">
          <p className="font-display text-display-lg font-black text-ink">{formatPrice(price)}</p>
          <p className="mt-1 text-small text-muted">
            Prix {REGIONS[priceRegion].label}, TVA incluse
            {product.markets.length > 1 &&
              ` · ${product.markets
                .filter((m) => m !== priceRegion)
                .map((m) => `${REGIONS[m].label} : ${formatPrice(product.prices[m])}`)
                .join(", ")}`}
          </p>
          {!available && (
            <p className="mt-3 rounded-card bg-sand px-4 py-3 text-small text-charcoal">
              Ce modèle est vendu en {product.markets.map((m) => REGIONS[m].label).join(" et ")}.{" "}
              <button
                type="button"
                className="font-semibold text-orange-deep underline underline-offset-4"
                onClick={() => setRegion(product.markets[0])}
              >
                Passer en {REGIONS[product.markets[0]].label}
              </button>
            </p>
          )}
          <Button className="mt-6 w-full" onClick={onAdd}>
            Ajouter au panier
          </Button>
          <p role="status" className="mt-3 min-h-[1.5rem] text-[0.95rem]">
            {added && (
              <span className="inline-flex items-center gap-2 text-charcoal">
                <Check size={18} className="text-orange-deep" aria-hidden />
                Ajouté au panier.{" "}
                <Link
                  href="/panier"
                  className="font-semibold text-orange-deep underline underline-offset-4"
                >
                  Voir le panier
                </Link>
              </span>
            )}
          </p>
          <ul className="mt-4 space-y-1 text-small text-muted">
            <li>
              Garantie : 2 à 3 ans selon le modèle (durée exacte :{" "}
              <MaybeTbc value={product.warrantyYears} />)
            </li>
            <li>Livraison dans une boîte compostable</li>
            <li>Outil de démontage fourni</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
