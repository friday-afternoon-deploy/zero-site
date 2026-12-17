"use client";
import { useId, useState } from "react";
import { Button, DemoNotice } from "./ui";

const TOPICS = [
  "Ma commande",
  "Une pièce ou une réparation",
  "La reprise",
  "La garantie",
  "Autre question",
];

export function ContactForm() {
  const id = useId();
  const [v, setV] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!v.name.trim()) errs.name = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
      errs.email = "Saisissez une adresse e-mail valide.";
    if (v.message.trim().length < 10)
      errs.message = "Décrivez votre demande en quelques mots (10 caractères minimum).";
    setErrors(errs);
    if (!Object.keys(errs).length) setSent(true);
  };

  if (sent)
    return (
      <div role="status" className="space-y-4 rounded-card bg-sand p-6">
        <p className="font-display text-display-sm font-bold text-ink">
          Merci, votre message est bien parti.
        </p>
        <p>Nous vous répondons en moins de 24 heures.</p>
        <DemoNotice>Aucun message n&apos;est réellement envoyé.</DemoNotice>
      </div>
    );

  const err = (k: string) =>
    errors[k] && (
      <p id={`${id}-${k}-err`} className="mt-1 text-[0.95rem] font-medium text-[#9A2A00]">
        {errors[k]}
      </p>
    );
  const input = "mt-2 min-h-[48px] w-full rounded-card border border-line bg-white px-4";

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="block font-semibold text-ink">
            Nom
          </label>
          <input
            id={`${id}-name`}
            autoComplete="name"
            className={input}
            value={v.name}
            onChange={(e) => setV({ ...v, name: e.target.value })}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="block font-semibold text-ink">
            Adresse e-mail
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            className={input}
            value={v.email}
            onChange={(e) => setV({ ...v, email: e.target.value })}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
          />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-topic`} className="block font-semibold text-ink">
          Sujet
        </label>
        <select
          id={`${id}-topic`}
          className={`${input} pr-10`}
          value={v.topic}
          onChange={(e) => setV({ ...v, topic: e.target.value })}
        >
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="block font-semibold text-ink">
          Votre message
        </label>
        <textarea
          id={`${id}-message`}
          rows={5}
          className={`${input} py-3`}
          value={v.message}
          onChange={(e) => setV({ ...v, message: e.target.value })}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${id}-message-err` : undefined}
        />
        {err("message")}
      </div>
      <Button type="submit">Envoyer</Button>
    </form>
  );
}
