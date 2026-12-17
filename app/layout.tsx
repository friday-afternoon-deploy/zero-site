import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

/**
 * Zen Kaku Gothic New, caractères latins uniquement (auto-hébergée, ~10 Ko par graisse).
 * next/font/google embarquerait les 480 plages Unicode japonaises dans le CSS critique.
 */
const zen = localFont({
  src: [
    { path: "./fonts/zen-latin-400.woff2", weight: "400" },
    { path: "./fonts/zen-latin-500.woff2", weight: "500" },
    { path: "./fonts/zen-latin-700.woff2", weight: "700" },
    { path: "./fonts/zen-latin-900.woff2", weight: "900" },
  ],
  variable: "--font-zen",
  display: "swap",
  adjustFontFallback: "Arial",
});

/**
 * Les glyphes ゼロ en Zen Kaku Gothic New (sous-ensemble de moins de 1 Ko par graisse),
 * pour ne pas charger toute la police japonaise sur les pages en français et en anglais.
 */
const zenKatakana = localFont({
  src: [
    { path: "./fonts/zen-zero-400.woff2", weight: "400" },
    { path: "./fonts/zen-zero-700.woff2", weight: "700" },
    { path: "./fonts/zen-zero-900.woff2", weight: "900" },
  ],
  variable: "--font-zen-ja",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ZERO ゼロ · Smartphones modulables fabriqués au Japon",
    template: "%s · ZERO ゼロ",
  },
  description:
    "Des smartphones Android modulables, réparables et fabriqués au Japon. Changez la batterie, gardez le reste. De 299 à 529 €.",
  openGraph: {
    type: "website",
    siteName: "ZERO ゼロ",
    locale: "fr_FR",
    title: "ZERO ゼロ · zero waste. 100% modular.",
    description: "Des smartphones Android modulables, réparables et fabriqués au Japon.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F4EFE6",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const t = await getTranslations("meta");
  return (
    <html lang={locale} className={`${zen.variable} ${zenKatakana.variable} ${inter.variable}`}>
      {locale === "ja" && (
        // Version japonaise : police japonaise complète, chargée à la demande par plages Unicode.
        <head>
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          {/* eslint-disable-next-line @next/next/no-page-custom-font -- chargée seulement pour le japonais */}
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap"
          />
        </head>
      )}
      <body>
        <NextIntlClientProvider>
          <a
            href="#contenu"
            className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {t("skip")}
          </a>
          <Header />
          <main id="contenu" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
