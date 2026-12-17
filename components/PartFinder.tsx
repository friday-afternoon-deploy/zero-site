"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Clock } from "lucide-react";
import { useId, useState } from "react";
import { ModuleIcon } from "./ModuleIcon";
import { Button, Tbc, cx, formatOrTbc } from "./ui";
import { MODULE_ORDER, MODULES, parts } from "@/content/catalog";
import { products, type ModuleId } from "@/content/products";
import { useCart } from "@/lib/cart";

export function PartFinder() {
  const params = useSearchParams();
  const id = useId();
  const { add } = useCart();
  const initialModel = products.some((p) => p.slug === params.get("modele"))
    ? params.get("modele")!
    : "";
  const initialModule = (MODULE_ORDER as string[]).includes(params.get("module") ?? "")
    ? (params.get("module") as ModuleId)
    : null;
  const [model, setModel] = useState(initialModel);
  const [mod, setMod] = useState<ModuleId | null>(initialModule);
  const [added, setAdded] = useState<string | null>(null);

  const part = parts.find((p) => p.productSlug === model && p.module === mod);
  const product = products.find((p) => p.slug === model);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-7">
        <div>
          <p className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
            Étape 1
          </p>
          <label
            htmlFor={`${id}-model`}
            className="mt-2 block font-display text-display-sm font-bold text-ink"
          >
            Votre modèle
          </label>
          <select
            id={`${id}-model`}
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setAdded(null);
            }}
            className="mt-3 min-h-[52px] w-full rounded-card border border-line bg-white px-4 pr-10"
          >
            <option value="">Choisissez votre ZERO</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <fieldset disabled={!model} className="disabled:opacity-50">
          <legend>
            <span className="block text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
              Étape 2
            </span>
            <span className="mt-2 block font-display text-display-sm font-bold text-ink">
              Le module à changer
            </span>
          </legend>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MODULE_ORDER.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mod === m}
                onClick={() => {
                  setMod(m);
                  setAdded(null);
                }}
                className={cx(
                  "flex min-h-[96px] flex-col items-center justify-center gap-2 rounded-card border p-3 font-medium",
                  mod === m
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-charcoal hover:border-charcoal",
                )}
              >
                <ModuleIcon id={m} />
                {MODULES[m].name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="lg:col-span-5">
        <div
          aria-live="polite"
          className="h-full rounded-card border border-line bg-sand p-6 lg:p-8"
        >
          <p className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
            Étape 3 · Votre pièce
          </p>
          {part && product && mod ? (
            <div>
              <h2 className="mt-3 font-display text-display-md font-black text-ink">{part.name}</h2>
              <p className="mt-1 text-small text-muted">
                Compatible : {product.name} (châssis unique ZERO)
              </p>
              <p className="mt-6 font-display text-display-sm font-bold text-ink">
                {formatOrTbc(part.price)}
              </p>
              <p className="mt-3 flex items-center gap-2 text-charcoal">
                <Clock size={18} strokeWidth={1.5} aria-hidden /> Remplacement :{" "}
                {MODULES[mod].replaceTime}
              </p>
              <p className="mt-2 text-[0.95rem] text-charcoal">{MODULES[mod].description}</p>
              <Button
                className="mt-6 w-full"
                onClick={() => {
                  add({
                    id: part.id,
                    kind: "piece",
                    name: part.name,
                    detail: `Pour ${product.name}`,
                    price: part.price,
                    href: `/pieces?modele=${model}&module=${mod}`,
                  });
                  setAdded(part.id);
                }}
              >
                Ajouter au panier
              </Button>
              {added === part.id && (
                <p role="status" className="mt-3 flex items-center gap-2 text-[0.95rem]">
                  <Check size={18} className="text-orange-deep" aria-hidden /> Ajoutée.{" "}
                  <Link
                    href="/panier"
                    className="font-semibold text-orange-deep underline underline-offset-4"
                  >
                    Voir le panier
                  </Link>
                </p>
              )}
              <Link
                href={`/reparation#${MODULES[mod].tutorial}`}
                className="mt-4 inline-flex min-h-[44px] items-center font-semibold text-orange-deep underline underline-offset-4"
              >
                Voir le tutoriel : {MODULES[mod].name.toLowerCase()}
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-charcoal">
              Choisissez votre modèle puis le module : nous affichons la pièce compatible, son prix
              et le temps de remplacement.
            </p>
          )}
          {part && part.price === null && (
            <p className="mt-4 text-small text-muted">
              Prix des pièces : <Tbc />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
