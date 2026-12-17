"use client";
import { Check } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button, DemoNotice, Tbc, cx } from "./ui";

const CONDITIONS = [
  { id: "comme-neuf", label: "Comme neuf", hint: "Aucune rayure visible, tout fonctionne." },
  { id: "bon", label: "Bon état", hint: "Quelques rayures légères, tout fonctionne." },
  { id: "use", label: "Usé", hint: "Rayures marquées ou batterie faible, mais il s'allume." },
  { id: "hs", label: "En panne", hint: "Écran cassé, ne s'allume plus ou autre panne." },
];

type Data = {
  brand: string;
  model: string;
  condition: string;
  name: string;
  email: string;
  address: string;
};
const EMPTY: Data = { brand: "", model: "", condition: "", name: "", email: "", address: "" };
const STEPS = ["Votre ancien téléphone", "Son état", "Vos coordonnées"];

export function TradeInForm() {
  const id = useId();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const set = (k: keyof Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const validate = () => {
    const e: typeof errors = {};
    if (step === 0) {
      if (!data.brand.trim()) e.brand = "Indiquez la marque.";
      if (!data.model.trim()) e.model = "Indiquez le modèle.";
    }
    if (step === 1 && !data.condition) e.condition = "Choisissez l'état du téléphone.";
    if (step === 2) {
      if (!data.name.trim()) e.name = "Indiquez votre nom.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        e.email = "Saisissez une adresse e-mail valide.";
      if (!data.address.trim()) e.address = "Indiquez l'adresse d'envoi de l'étiquette.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    if (step < 2) setStep(step + 1);
    else setDone(true);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const field = (
    k: keyof Data,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="block font-semibold text-ink">
        {label}
      </label>
      <input
        id={`${id}-${k}`}
        value={data[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${id}-${k}-err` : undefined}
        className="mt-2 min-h-[48px] w-full rounded-card border border-line bg-white px-4"
        {...props}
      />
      {errors[k] && (
        <p id={`${id}-${k}-err`} className="mt-1 text-[0.95rem] font-medium text-[#9A2A00]">
          {errors[k]}
        </p>
      )}
    </div>
  );

  if (done) {
    const cond = CONDITIONS.find((c) => c.id === data.condition)?.label;
    return (
      <div className="rounded-card border border-line bg-sand p-6 lg:p-10">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-display-md font-black text-ink"
        >
          Merci, {data.name.split(" ")[0]}. Voici la suite.
        </h2>
        <p className="mt-3 text-charcoal">
          {data.brand} {data.model}, état : {cond?.toLowerCase()}.
        </p>
        <ol className="mt-6 space-y-4">
          <li className="flex gap-3">
            <Check className="mt-1 shrink-0 text-orange-deep" size={20} aria-hidden />
            <span>
              <strong>
                Votre bon d&apos;achat estimé : <Tbc />
              </strong>
              . Il est valable sur tout le site ZERO, téléphones, pièces et accessoires. Le montant
              définitif est confirmé après contrôle du téléphone.
            </span>
          </li>
          <li className="flex gap-3">
            <Check className="mt-1 shrink-0 text-orange-deep" size={20} aria-hidden />
            <span>
              Une étiquette d&apos;envoi prépayée vous est envoyée à <strong>{data.email}</strong>.
              Glissez le téléphone dans n&apos;importe quel carton et déposez-le en point relais.
            </span>
          </li>
          <li className="flex gap-3">
            <Check className="mt-1 shrink-0 text-orange-deep" size={20} aria-hidden />
            <span>
              Pensez à sauvegarder vos données et à réinitialiser le téléphone avant l&apos;envoi.
            </span>
          </li>
        </ol>
        <div className="mt-6">
          <DemoNotice>
            Aucune étiquette n&apos;est réellement envoyée et aucune donnée n&apos;est enregistrée.
          </DemoNotice>
        </div>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setData(EMPTY);
            setStep(0);
            setDone(false);
          }}
        >
          Faire reprendre un autre téléphone
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={next}
      noValidate
      className="rounded-card border border-line bg-paper p-6 lg:p-10"
    >
      <ol className="flex gap-2" aria-label="Étapes">
        {STEPS.map((s, i) => (
          <li
            key={s}
            aria-current={i === step ? "step" : undefined}
            className={cx("h-1.5 flex-1 rounded-full", i <= step ? "bg-orange" : "bg-line")}
          >
            <span className="sr-only">
              Étape {i + 1} : {s}
              {i < step ? " (terminée)" : ""}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
        Étape {step + 1} sur 3
      </p>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-2 font-display text-display-md font-black text-ink"
      >
        {STEPS[step]}
      </h2>

      <div className="mt-6 space-y-5">
        {step === 0 && (
          <>
            {field("brand", "Marque", {
              placeholder: "Ex. ZERO, Samsung, Apple, Xiaomi…",
              autoComplete: "off",
            })}
            {field("model", "Modèle", { placeholder: "Ex. Galaxy S20", autoComplete: "off" })}
            <p className="text-small text-muted">
              Nous reprenons les téléphones de toutes les marques.
            </p>
          </>
        )}
        {step === 1 && (
          <fieldset aria-describedby={errors.condition ? `${id}-cond-err` : undefined}>
            <legend className="sr-only">État du téléphone</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {CONDITIONS.map((c) => (
                <label
                  key={c.id}
                  className={cx(
                    "flex cursor-pointer gap-3 rounded-card border p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-orange-deep",
                    data.condition === c.id
                      ? "border-ink bg-sand"
                      : "border-line hover:border-charcoal",
                  )}
                >
                  <input
                    type="radio"
                    name="condition"
                    value={c.id}
                    checked={data.condition === c.id}
                    onChange={set("condition")}
                    className="mt-1 h-5 w-5 shrink-0 accent-[#B34700]"
                  />
                  <span>
                    <span className="block font-semibold text-ink">{c.label}</span>
                    <span className="block text-[0.95rem] text-charcoal">{c.hint}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors.condition && (
              <p id={`${id}-cond-err`} className="mt-2 text-[0.95rem] font-medium text-[#9A2A00]">
                {errors.condition}
              </p>
            )}
          </fieldset>
        )}
        {step === 2 && (
          <>
            {field("name", "Nom et prénom", { autoComplete: "name" })}
            {field("email", "Adresse e-mail", { type: "email", autoComplete: "email" })}
            {field("address", "Adresse postale", { autoComplete: "street-address" })}
          </>
        )}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
            Retour
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit">{step < 2 ? "Continuer" : "Obtenir mon bon d'achat"}</Button>
      </div>
    </form>
  );
}
