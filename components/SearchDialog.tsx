"use client";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useId, useMemo, useRef, useState } from "react";
import { searchIndex } from "@/content/site";

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function SearchButton({ label }: { label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const inputId = useId();
  const results = useMemo(() => {
    const n = normalize(q.trim());
    if (!n) return [];
    return searchIndex.filter((r) => normalize(`${r.title} ${r.keywords}`).includes(n)).slice(0, 8);
  }, [q]);

  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-sand"
        aria-label={label}
      >
        <Search size={20} strokeWidth={1.5} aria-hidden />
      </button>
      <dialog
        ref={ref}
        aria-labelledby={`${inputId}-title`}
        className="m-0 mx-auto mt-[10vh] w-[min(640px,calc(100%-2rem))] rounded-card border border-line bg-paper p-0 text-charcoal backdrop:bg-ink/40"
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 id={`${inputId}-title`} className="font-display text-display-sm font-bold text-ink">
              Rechercher
            </h2>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-sand"
              aria-label="Fermer la recherche"
            >
              <X size={20} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <label htmlFor={inputId} className="mt-4 block text-small font-semibold">
            Un modèle, une pièce, une question
          </label>
          <input
            id={inputId}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ex. batterie, Zero Top, reprise"
            className="mt-2 w-full rounded-card border border-line bg-white px-4 py-3"
            autoComplete="off"
          />
          <ul className="mt-4 divide-y divide-line" aria-live="polite">
            {results.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  onClick={close}
                  className="flex items-center justify-between gap-4 py-3 hover:text-orange-deep"
                >
                  <span className="font-medium">{r.title}</span>
                  <span className="text-small text-muted">{r.type}</span>
                </Link>
              </li>
            ))}
            {q.trim() && results.length === 0 && (
              <li className="py-3 text-muted">
                Aucun résultat. Essayez « batterie » ou « reprise ».
              </li>
            )}
          </ul>
        </div>
      </dialog>
    </>
  );
}
