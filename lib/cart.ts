"use client";
import { createStore } from "./storage";

export type CartItem = {
  /** Identifiant unique de la ligne (produit + finition + marché). */
  id: string;
  kind: "telephone" | "piece" | "accessoire";
  name: string;
  detail?: string;
  /** Prix unitaire en euros ; null si le prix est encore à compléter. */
  price: number | null;
  qty: number;
  href: string;
};

const store = createStore<CartItem[]>("zero-cart", []);

export function useCart() {
  const [items, setItems, hydrated] = store.useStore();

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
  const total = items.reduce((n, i) => n + (i.price ?? 0) * i.qty, 0);
  const hasUnknownPrice = items.some((i) => i.price === null);

  return { items, add, setQty, remove, clear, count, total, hasUnknownPrice, hydrated };
}
