"use client";
import { useSyncExternalStore } from "react";

/** Petit magasin persistant dans localStorage, partagé entre composants. */
export function createStore<T>(key: string, initial: T) {
  let state = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) state = JSON.parse(raw) as T;
    } catch {
      /* stockage indisponible : on garde l'état initial */
    }
  };

  const set = (next: T | ((prev: T) => T)) => {
    load();
    state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* ignore */
    }
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };

  const getSnapshot = () => {
    load();
    return state;
  };

  function useStore(): [T, typeof set, boolean] {
    const value = useSyncExternalStore(subscribe, getSnapshot, () => initial);
    const hydrated = useSyncExternalStore(
      subscribe,
      () => true,
      () => false,
    );
    return [value, set, hydrated];
  }

  return { useStore, set, get: getSnapshot };
}
