"use client";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ButtonLink, Tbc, formatOrTbc } from "./ui";
import { formatPrice } from "@/content/products";
import { useCart } from "@/lib/cart";

export function CartView() {
  const { items, setQty, remove, total, hasUnknownPrice, hydrated, count } = useCart();

  if (!hydrated)
    return (
      <div className="min-h-[19rem] rounded-card bg-sand p-8 lg:p-12" aria-busy="true">
        <p className="text-muted">Chargement du panier…</p>
      </div>
    );

  if (items.length === 0)
    return (
      <div className="min-h-[19rem] rounded-card bg-sand p-8 lg:p-12">
        <h2 className="font-display text-display-md font-black text-ink">Votre panier est vide.</h2>
        <p className="mt-3 text-charcoal">
          Commencez par choisir un téléphone, ou une pièce pour celui que vous avez déjà.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/gamme">Choisir mon ZERO</ButtonLink>
          <ButtonLink href="/pieces" variant="outline">
            Trouver ma pièce
          </ButtonLink>
        </div>
      </div>
    );

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul
        className="divide-y divide-line border-y border-line lg:col-span-8"
        aria-label="Articles du panier"
      >
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
            <div className="flex-1">
              <p className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
                {item.kind === "telephone"
                  ? "Téléphone"
                  : item.kind === "piece"
                    ? "Pièce"
                    : "Accessoire"}
              </p>
              <Link
                href={item.href}
                className="mt-1 block font-display text-display-sm font-bold text-ink hover:underline"
              >
                {item.name}
              </Link>
              {item.detail && <p className="text-small text-muted">{item.detail}</p>}
              <p className="mt-1 text-[0.95rem] text-charcoal">
                Prix unitaire : {formatOrTbc(item.price)}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div
                className="flex items-center rounded-full border border-line"
                role="group"
                aria-label={`Quantité de ${item.name}`}
              >
                <button
                  type="button"
                  onClick={() => setQty(item.id, item.qty - 1)}
                  disabled={item.qty <= 1}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40"
                  aria-label={`Retirer un ${item.name}`}
                >
                  <Minus size={16} aria-hidden />
                </button>
                <span className="w-8 text-center font-semibold" aria-live="polite">
                  {item.qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(item.id, item.qty + 1)}
                  disabled={item.qty >= 10}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40"
                  aria-label={`Ajouter un ${item.name}`}
                >
                  <Plus size={16} aria-hidden />
                </button>
              </div>
              <p className="w-24 text-right font-semibold text-ink">
                {item.price === null ? <Tbc /> : formatPrice(item.price * item.qty)}
              </p>
              <button
                type="button"
                onClick={() => remove(item.id)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-sand"
                aria-label={`Supprimer ${item.name} du panier`}
              >
                <Trash2 size={18} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <aside
        aria-labelledby="summary"
        className="h-fit rounded-card bg-sand p-6 lg:col-span-4 lg:p-8"
      >
        <h2 id="summary" className="font-display text-display-sm font-bold text-ink">
          Récapitulatif
        </h2>
        <dl className="mt-4 space-y-2">
          <div className="flex justify-between">
            <dt>Articles</dt>
            <dd>{count}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Livraison</dt>
            <dd>
              <Tbc />
            </dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 font-display text-display-sm font-bold text-ink">
            <dt>Total TTC</dt>
            <dd data-testid="cart-total">{formatPrice(total)}</dd>
          </div>
        </dl>
        {hasUnknownPrice && (
          <p className="mt-3 text-small text-muted">
            Hors articles dont le prix est encore <Tbc />.
          </p>
        )}
        <ButtonLink href="/commande" className="mt-6 w-full">
          Passer commande
        </ButtonLink>
        <p className="mt-3 text-small text-muted">
          Démonstration : aucun paiement n&apos;est demandé.
        </p>
      </aside>
    </div>
  );
}
