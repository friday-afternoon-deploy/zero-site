"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";
import { LogoHorizontal } from "./Logo";
import { SearchButton } from "./SearchDialog";
import { cx } from "./ui";
import { useCart } from "@/lib/cart";
import { useRegion } from "@/lib/region";
import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n/config";
import type { Region } from "@/content/products";

const NAV = [
  { href: "/gamme", key: "gamme" },
  { href: "/modularite", key: "modularite" },
  { href: "/pieces", key: "pieces" },
  { href: "/reprise", key: "reprise" },
  { href: "/engagements", key: "engagements" },
] as const;

function Selectors({ idPrefix, className }: { idPrefix: string; className?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const { region, setRegion } = useRegion();

  const changeLocale = (l: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  const selectClass =
    "h-11 cursor-pointer rounded-full border border-line bg-paper pl-3 pr-8 text-small font-medium text-charcoal hover:border-charcoal";

  return (
    <div className={cx("flex items-center gap-2", className)}>
      <label htmlFor={`${idPrefix}-region`} className="sr-only">
        {t("nav.region")}
      </label>
      <select
        id={`${idPrefix}-region`}
        value={region}
        onChange={(e) => setRegion(e.target.value as Region)}
        className={selectClass}
      >
        <option value="europe">{t("region.europe")}</option>
        <option value="asie">{t("region.asie")}</option>
      </select>
      <label htmlFor={`${idPrefix}-lang`} className="sr-only">
        {t("nav.language")}
      </label>
      <select
        id={`${idPrefix}-lang`}
        value={locale}
        onChange={(e) => changeLocale(e.target.value as Locale)}
        className={selectClass}
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {l === "ja" ? "日本語" : l.toUpperCase()}
            {l !== "ja" ? ` · ${localeNames[l]}` : ""}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { count, hydrated } = useCart();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Ferme le menu mobile au changement de page et bloque le défilement quand il est ouvert.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const n = hydrated ? count : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-16 max-w-site items-center gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-12">
        <Link
          href="/"
          className="-ml-1 flex items-center rounded p-1 text-orange"
          onClick={() => setOpen(false)}
        >
          <LogoHorizontal className="h-8 w-auto lg:h-9" title={t("home")} />
        </Link>

        <nav aria-label={t("main")} className="ml-6 hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cx(
                    "inline-flex h-11 items-center rounded-full px-4 text-[0.95rem] font-medium hover:bg-sand",
                    isActive(item.href) ? "text-orange-deep" : "text-charcoal",
                  )}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Selectors idPrefix="desk" className="mr-2 hidden xl:flex" />
          <SearchButton label={t("search")} />
          <Link
            href="/panier"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-sand"
            aria-label={t("cartCount", { count: n })}
          >
            <ShoppingBag size={20} strokeWidth={1.5} aria-hidden />
            {n > 0 && (
              <span
                aria-hidden
                className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1 text-[0.7rem] font-bold text-ink"
              >
                {n}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <X size={22} strokeWidth={1.5} aria-hidden />
            ) : (
              <Menu size={22} strokeWidth={1.5} aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Sélecteurs visibles sous la barre sur tablette/ordinateur moyen */}
      <div className="hidden border-t border-line lg:block xl:hidden">
        <div className="mx-auto flex max-w-site justify-end px-12 py-2">
          <Selectors idPrefix="mid" />
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        id={menuId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper lg:hidden"
      >
        <nav aria-label={t("main")} className="px-5 pb-10 pt-6 sm:px-8">
          <ul className="divide-y divide-line border-y border-line">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cx(
                    "flex min-h-[60px] items-center font-display text-display-md font-bold",
                    isActive(item.href) ? "text-orange-deep" : "text-ink",
                  )}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1 text-[1rem]">
            {[
              ["/accessoires", "Accessoires"],
              ["/reparation", "Réparation"],
              ["/clean-oceans", "Clean Oceans"],
              ["/a-propos", "À propos"],
              ["/aide", "Aide"],
              ["/panier", t("cart")],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center text-charcoal"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Selectors idPrefix="mob" className="mt-8" />
        </nav>
      </div>
    </header>
  );
}
