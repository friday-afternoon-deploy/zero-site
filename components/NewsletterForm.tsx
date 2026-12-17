"use client";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { buttonClass } from "./ui";

export function NewsletterForm() {
  const t = useTranslations("home.newsletter");
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError(t("errorEmail"));
    if (!consent) return setError(t("errorConsent"));
    setError(null);
    setDone(true);
  };

  if (done)
    return (
      <p role="status" className="rounded-card border border-line bg-paper p-5 text-charcoal">
        {t("success")}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-xl">
      <label htmlFor={`${id}-email`} className="block font-semibold text-ink">
        {t("label")}
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("placeholder")}
          aria-invalid={error === t("errorEmail")}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-h-[48px] flex-1 rounded-full border border-line bg-white px-5"
        />
        <button type="submit" className={buttonClass("primary")}>
          {t("submit")}
        </button>
      </div>
      <div className="mt-4 flex items-start gap-3">
        <input
          id={`${id}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-[#B34700]"
        />
        <label htmlFor={`${id}-consent`} className="text-[0.95rem] text-charcoal">
          {t("consent")}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-3 font-medium text-[#9A2A00]">
          {error}
        </p>
      )}
    </form>
  );
}
