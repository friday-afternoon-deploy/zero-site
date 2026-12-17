"use client";
import { createStore } from "./storage";

export type Consent = "unknown" | "accepted" | "refused";
const store = createStore<Consent>("zero-cookie-consent", "unknown");

export function useConsent() {
  const [consent, setConsent, hydrated] = store.useStore();
  return { consent, setConsent, hydrated };
}
