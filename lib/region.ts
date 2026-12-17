"use client";
import { formatMoney, formatPrice, regionalPrice, REGIONS, type Region } from "@/content/products";
import { createStore } from "./storage";

const store = createStore<Region>("zero-region", "europe");

/** Région choisie (Europe ou Asie) : elle fixe la devise et le prix affichés partout. */
export function useRegion() {
  const [region, setRegion] = store.useStore();
  return {
    region,
    setRegion,
    currency: REGIONS[region].currency,
    /** Prix formaté dans la région choisie, ou « Prix à venir » si le prix n'est pas fixé. */
    format: (eur: number | null, asiaPriceEur?: number) =>
      eur === null ? "Prix à venir" : formatPrice(eur, region, asiaPriceEur),
    /** Prix d'une ligne (prix unitaire de la région × quantité), formaté. */
    formatLine: (eur: number | null, qty: number, asiaPriceEur?: number) =>
      eur === null
        ? "Prix à venir"
        : formatMoney(regionalPrice(eur, region, asiaPriceEur) * qty, REGIONS[region].currency),
  };
}
