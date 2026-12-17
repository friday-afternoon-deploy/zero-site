"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useConsent } from "@/lib/consent";
import { buttonClass } from "./ui";

/** Bandeau cookies : « Refuser » est aussi visible qu'« Accepter ». */
export function CookieBanner() {
  const t = useTranslations("cookie");
  const { consent, setConsent, hydrated } = useConsent();
  if (!hydrated || consent !== "unknown") return null;

  return (
    <section
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-card border border-line bg-paper p-5 shadow-[0_2px_12px_rgba(36,22,13,0.12)] sm:inset-x-6 sm:bottom-6"
    >
      <h2 id="cookie-title" className="font-display text-display-sm font-bold text-ink">
        {t("title")}
      </h2>
      <p className="mt-2 text-[0.95rem] text-charcoal">
        {t("text")}{" "}
        <Link
          href="/mentions-legales#cookies"
          className="font-semibold text-orange-deep underline underline-offset-4"
        >
          {t("more")}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className={buttonClass("ink")} onClick={() => setConsent("refused")}>
          {t("refuse")}
        </button>
        <button type="button" className={buttonClass("ink")} onClick={() => setConsent("accepted")}>
          {t("accept")}
        </button>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ label }: { label: string }) {
  const { setConsent } = useConsent();
  return (
    <button
      type="button"
      onClick={() => setConsent("unknown")}
      className="text-left hover:underline"
    >
      {label}
    </button>
  );
}
