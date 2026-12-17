"use client";
import type { Region } from "@/content/products";
import { createStore } from "./storage";

const store = createStore<Region>("zero-region", "europe");

export function useRegion() {
  const [region, setRegion] = store.useStore();
  return { region, setRegion };
}
