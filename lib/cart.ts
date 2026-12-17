"use client";
import { regionalPrice } from "@/content/products";
import { useRegion } from "./region";
import { createStore } from "./storage";

export type CartItem = {
  /** Identifiant unique de la ligne (produit + finition). */
  id: string;
  kind: "telephone" | "piece" | "accessoire";
  name: string;
  detail?: string;
  /** Prix unitaire en Europe, en euros ; null si le prix est encore à venir. */
  price: number | null;
  /** Prix de référence en Asie, en euros, s'il diffère (voir content/products.ts). */
  asiaPriceEur?: number;
  qty: number;
  href: string;
};

const store = createStore<CartItem[]>("zero-cart", []);

export function useCart() {
  const [items, setItems, hydrated] = store.useStore();
  const { region, currency } = useRegion();

  const add = (item: Omit<CartItem, "qty">, qty = 1) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found)
        return prev.map((i) => (i.id === item.id ? { ...i, qty: Math.min(i.qty + qty, 10) } : i));
      return [...prev, { ...item, qty }];
    });

  const setQty = (id: string, qty: number) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, 10)) } : i)),
    );

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  /** Total dans la devise de la région choisie. */
  const total = items.reduce(
    (n, i) => n + (i.price === null ? 0 : regionalPrice(i.price, region, i.asiaPriceEur) * i.qty),
    0,
  );
  const hasUnknownPrice = items.some((i) => i.price === null);

  return { items, add, setQty, remove, clear, count, total, currency, hasUnknownPrice, hydrated };
}
