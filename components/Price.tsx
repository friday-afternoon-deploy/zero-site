"use client";
import { useRegion } from "@/lib/region";

/** Prix affiché dans la devise de la région choisie (utilisable dans une page serveur). */
export function Price({ eur, asiaPriceEur }: { eur: number | null; asiaPriceEur?: number }) {
  const { format } = useRegion();
  return <>{format(eur, asiaPriceEur)}</>;
}
