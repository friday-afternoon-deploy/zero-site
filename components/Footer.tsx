import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { LogoStacked } from "./Logo";
import { CookieSettingsButton } from "./CookieBanner";
import { Container } from "./ui";

/** Pied de page sur aplat orange : tout le texte est en `ink` (contraste AA). */
export async function Footer() {
  const t = await getTranslations("footer");
  const columns = [
    {
      title: t("products"),
      links: [
        ["/gamme", t("gamme")],
        ["/pieces", t("pieces")],
        ["/accessoires", t("accessoires")],
        ["/clean-oceans", t("cleanOceans")],
      ],
    },
    {
      title: t("services"),
      links: [
        ["/modularite", t("modularite")],
        ["/reprise", t("reprise")],
        ["/reparation", t("reparation")],
      ],
    },
    {
      title: t("brand"),
      links: [
        ["/engagements", t("engagements")],
        ["/a-propos", t("about")],
      ],
    },
    {
      title: t("help"),
      links: [
        ["/aide", t("faq")],
        ["/aide#contact", t("contact")],
        ["/mentions-legales", t("legal")],
      ],
    },
  ];

  return (
    <footer className="bg-orange text-ink">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LogoStacked className="h-24 w-auto text-ink" title="ZERO ゼロ" />
            <p className="mt-6 font-display text-display-sm font-bold">zero waste. 100% modular.</p>
            <p className="mt-2 text-[0.95rem]">{t("madeIn")}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-small font-semibold uppercase tracking-eyebrow">{col.title}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map(([href, label]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex min-h-[44px] items-center hover:underline sm:min-h-[36px]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                  {col.title === t("help") && (
                    <li className="flex min-h-[44px] items-center sm:min-h-[36px]">
                      <CookieSettingsButton label={t("cookies")} />
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-ink/25 pt-6 text-small sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} ZERO · ゼロ</p>
          <p>{t("demo")}</p>
        </div>
      </Container>
    </footer>
  );
}
