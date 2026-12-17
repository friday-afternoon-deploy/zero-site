"use client";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button, ButtonLink, DemoNotice } from "./ui";
import { formatMoney } from "@/content/products";
import { useRegion } from "@/lib/region";
import { useCart } from "@/lib/cart";

const FIELDS = [
  { k: "firstName", label: "Prénom", auto: "given-name" },
  { k: "lastName", label: "Nom", auto: "family-name" },
  { k: "email", label: "Adresse e-mail", auto: "email", type: "email" },
  { k: "address", label: "Adresse", auto: "street-address" },
  { k: "zip", label: "Code postal", auto: "postal-code" },
  { k: "city", label: "Ville", auto: "address-level2" },
] as const;

type Key = (typeof FIELDS)[number]["k"];

export function CheckoutForm() {
  const id = useId();
  const router = useRouter();
  const { items, total, currency, hydrated, clear, hasUnknownPrice } = useCart();
  const { formatLine } = useRegion();
  const [values, setValues] = useState<Record<Key, string>>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    zip: "",
    city: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});

  if (!hydrated)
    return (
      <div className="min-h-[19rem] rounded-card bg-sand p-8" aria-busy="true">
        <p className="text-muted">Chargement…</p>
      </div>
    );
  if (items.length === 0)
    return (
      <div className="min-h-[19rem] rounded-card bg-sand p-8">
        <p className="text-charcoal">Votre panier est vide.</p>
        <ButtonLink href="/gamme" className="mt-4">
          Choisir mon ZERO
        </ButtonLink>
      </div>
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    for (const f of FIELDS)
      if (!values[f.k].trim()) errs[f.k] = `Indiquez : ${f.label.toLowerCase()}.`;
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errs.email = "Saisissez une adresse e-mail valide.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${id}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const ref = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    sessionStorage.setItem(
      "zero-last-order",
      JSON.stringify({ ref, firstName: values.firstName, email: values.email }),
    );
    clear();
    router.push("/commande/confirmation");
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <DemoNotice>
          Ce tunnel de commande est une maquette. Aucune commande n&apos;est passée, aucun paiement
          n&apos;est demandé.
        </DemoNotice>
        <fieldset>
          <legend className="font-display text-display-sm font-bold text-ink">
            1. Vos coordonnées et la livraison
          </legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div
                key={f.k}
                className={f.k === "email" || f.k === "address" ? "sm:col-span-2" : undefined}
              >
                <label htmlFor={`${id}-${f.k}`} className="block font-semibold text-ink">
                  {f.label}
                </label>
                <input
                  id={`${id}-${f.k}`}
                  type={"type" in f ? f.type : "text"}
                  autoComplete={f.auto}
                  value={values[f.k]}
                  onChange={(e) => setValues((v) => ({ ...v, [f.k]: e.target.value }))}
                  aria-invalid={!!errors[f.k]}
                  aria-describedby={errors[f.k] ? `${id}-${f.k}-err` : undefined}
                  className="mt-2 min-h-[48px] w-full rounded-card border border-line bg-white px-4"
                />
                {errors[f.k] && (
                  <p
                    id={`${id}-${f.k}-err`}
                    className="mt-1 text-[0.95rem] font-medium text-[#9A2A00]"
                  >
                    {errors[f.k]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-display text-display-sm font-bold text-ink">2. Paiement</legend>
          <p className="mt-3 rounded-card border border-dashed border-line p-5 text-charcoal">
            Le paiement est désactivé sur ce site de démonstration.
          </p>
        </fieldset>
      </div>
      <aside
        className="h-fit rounded-card bg-sand p-6 lg:col-span-5 lg:p-8"
        aria-labelledby={`${id}-sum`}
      >
        <h2 id={`${id}-sum`} className="font-display text-display-sm font-bold text-ink">
          Votre commande
        </h2>
        <ul className="mt-4 divide-y divide-line">
          {items.map((i) => (
            <li key={i.id} className="flex justify-between gap-4 py-3 text-[0.95rem]">
              <span>
                {i.qty} × {i.name}
              </span>
              <span>{formatLine(i.price, i.qty, i.asiaPriceEur)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-line pt-4 font-display text-display-sm font-bold text-ink">
          <span>Total TTC</span>
          <span>{formatMoney(total, currency)}</span>
        </p>
        {hasUnknownPrice && (
          <p className="mt-2 text-small text-muted">Hors articles dont le prix est à venir.</p>
        )}
        <Button type="submit" className="mt-6 w-full">
          Valider la commande (démonstration)
        </Button>
      </aside>
    </form>
  );
}
