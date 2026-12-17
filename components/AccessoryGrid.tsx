"use client";
import { Cable, Check, Shield, Wrench } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui";
import { Price } from "./Price";
import { accessories } from "@/content/catalog";
import { useCart } from "@/lib/cart";

const ICONS = { "Coques et protections": Shield, Câbles: Cable, Outils: Wrench } as const;

export function AccessoryGrid() {
  const { add } = useCart();
  const [added, setAdded] = useState<string | null>(null);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {accessories.map((a) => {
        const Icon = ICONS[a.category];
        return (
          <li
            key={a.id}
            className="flex flex-col overflow-hidden rounded-card border border-line bg-paper"
          >
            <div
              className={
                a.ocean
                  ? "flex h-40 items-center justify-center bg-ocean text-paper"
                  : "flex h-40 items-center justify-center bg-sand text-orange-deep"
              }
            >
              <Icon size={48} strokeWidth={1.5} aria-hidden />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
                {a.category}
              </p>
              <h2 className="mt-2 font-display text-display-sm font-bold text-ink">{a.name}</h2>
              <p className="mt-2 text-[0.95rem] text-charcoal">{a.description}</p>
              <p className="mt-2 text-small text-muted">Matière : {a.material}</p>
              <p className="mt-4 font-semibold text-ink">
                <Price eur={a.price} />
              </p>
              <Button
                variant="outline"
                className="mt-auto w-full"
                style={{ marginTop: "1.25rem" }}
                onClick={() => {
                  add({
                    id: a.id,
                    kind: "accessoire",
                    name: a.name,
                    detail: a.material,
                    price: a.price,
                    href: "/accessoires",
                  });
                  setAdded(a.id);
                }}
              >
                Ajouter au panier<span className="sr-only"> : {a.name}</span>
              </Button>
              <p role="status" className="mt-2 min-h-[1.5rem] text-small">
                {added === a.id && (
                  <span className="inline-flex items-center gap-1">
                    <Check size={16} className="text-orange-deep" aria-hidden /> Ajouté au panier
                  </span>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
