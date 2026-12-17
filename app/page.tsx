import Link from "next/link";
import { ArrowRight, BatteryCharging, Recycle, RefreshCw, Search, Wrench } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink, Container, Eyebrow, SectionTitle } from "@/components/ui";
import { ImageSlot } from "@/components/ImageSlot";
import { FinishPhoto } from "@/components/FinishPhoto";
import { ModuleExplode } from "@/components/ModuleExplode";
import { NewsletterForm } from "@/components/NewsletterForm";
import { RegionPitch } from "@/components/RegionPitch";
import { Reveal } from "@/components/Reveal";
import { images } from "@/content/images";
import { AUDIENCES, products, type Audience } from "@/content/products";

export default async function HomePage() {
  const t = await getTranslations("home");

  const audiences: Audience[] = ["grand-public", "professionnels", "passionnes"];
  const cycle = [
    { icon: Search, key: "s1" },
    { icon: BatteryCharging, key: "s2" },
    { icon: Wrench, key: "s3" },
    { icon: RefreshCw, key: "s4" },
    { icon: Recycle, key: "s5" },
  ] as const;

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <Container className="grid min-h-[calc(100svh-4rem)] items-center gap-10 py-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
            <h1 id="hero-title" className="mt-4 font-display text-display-xl font-black text-ink">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-[1.1875rem] text-charcoal">{t("hero.subtitle")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/gamme">{t("hero.ctaPrimary")}</ButtonLink>
              <ButtonLink href="/modularite" variant="outline">
                {t("hero.ctaSecondary")}
              </ButtonLink>
            </div>
            <p className="mt-8 text-small text-muted">zero waste. 100% modular.</p>
          </div>
          <div className="lg:col-span-6">
            <ImageSlot
              image={images.packaging}
              priority
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Container>
      </section>

      {/* 2. Animation signature */}
      <ModuleExplode
        labels={{
          batterie: t("explode.batterie"),
          ecran: t("explode.ecran"),
          camera: t("explode.camera"),
          coque: t("explode.coque"),
        }}
        t={{
          eyebrow: t("explode.eyebrow"),
          title: t("explode.title"),
          text: t("explode.text"),
          link: t("explode.link"),
        }}
      />

      {/* 2 bis. L'écran */}
      <section aria-labelledby="screen-title" className="bg-sand py-20 lg:py-28">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ImageSlot
              image={images.ecran}
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
            />
          </div>
          <SectionTitle
            id="screen-title"
            eyebrow={t("screen.eyebrow")}
            title={t("screen.title")}
            className="lg:col-span-5"
          >
            <p>{t("screen.text")}</p>
          </SectionTitle>
        </Container>
      </section>

      {/* 3. Trois preuves */}
      <section aria-labelledby="proofs-title" className="py-20 lg:py-28">
        <Container>
          <h2 id="proofs-title" className="sr-only">
            {t("proofs.eyebrow")}
          </h2>
          <Eyebrow>{t("proofs.eyebrow")}</Eyebrow>
          <ul className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {(["1", "2", "3"] as const).map((n, i) => (
              <Reveal as="li" key={n} delay={i * 0.08} className="border-t border-line pt-6">
                <p className="font-display text-[clamp(3.5rem,2rem+5vw,6rem)] font-black leading-none text-orange-deep">
                  {t(`proofs.p${n}n`)}
                </p>
                <p className="mt-3 font-display text-display-sm font-bold text-ink">
                  {t(`proofs.p${n}`)}
                </p>
                <p className="mt-2 text-charcoal">{t(`proofs.p${n}d`)}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. La gamme par usage */}
      <section aria-labelledby="range-title" className="bg-sand py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionTitle
              id="range-title"
              eyebrow={t("range.eyebrow")}
              title={t("range.title")}
              className="lg:col-span-7"
            >
              <p>{t("range.text")}</p>
            </SectionTitle>
            <RegionPitch className="lg:col-span-5" />
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {audiences.map((a, i) => {
              const models = products.filter((p) => p.audience === a);
              const featured = models[0].finishes[0];
              return (
                <Reveal as="li" key={a} delay={i * 0.08}>
                  <Link
                    href={`/gamme?usage=${a}`}
                    className="group flex h-full flex-col rounded-card border border-line bg-paper p-6 transition-colors hover:border-charcoal"
                  >
                    <div className="flex h-56 items-center justify-center rounded-card bg-sand">
                      <FinishPhoto finish={featured} className="h-48" label="" />
                    </div>
                    <h3 className="mt-6 font-display text-display-md font-black text-ink">
                      {AUDIENCES[a].label}
                    </h3>
                    <p className="mt-2 font-medium text-ink">{AUDIENCES[a].promise}</p>
                    <p className="mt-3 text-small text-muted">
                      {t("range.models", { count: models.length })} :{" "}
                      {models.map((m) => m.name).join(", ")}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-orange-deep">
                      {t("range.see")}
                      <ArrowRight
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 5. Cycle de vie */}
      <section aria-labelledby="cycle-title" className="py-20 lg:py-28">
        <Container>
          <SectionTitle id="cycle-title" eyebrow={t("cycle.eyebrow")} title={t("cycle.title")} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {cycle.map(({ icon: Icon, key }, i) => (
              <li key={key} className="flex flex-col bg-paper p-6">
                <div className="flex items-center justify-between">
                  <Icon size={28} strokeWidth={1.5} className="text-orange-deep" aria-hidden />
                  <span className="text-small font-semibold text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-display-sm font-bold text-ink">
                  {t(`cycle.${key}`)}
                </h3>
                <p className="mt-2 text-[0.95rem] text-charcoal">{t(`cycle.${key}d`)}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 6. Clean Oceans */}
      <section aria-labelledby="ocean-title" className="bg-ocean py-20 text-paper lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">{t("ocean.eyebrow")}</Eyebrow>
            <h2
              id="ocean-title"
              className="mt-3 font-display text-display-lg font-black text-paper"
            >
              {t("ocean.title")}
            </h2>
            <p className="mt-4 max-w-prose text-ocean-light">{t("ocean.text")}</p>
            <ButtonLink href="/clean-oceans" variant="outline-light" className="mt-8">
              {t("ocean.cta")}
            </ButtonLink>
          </div>
          <div className="lg:col-span-5">
            <ImageSlot
              image={images.cleanOceansPlage}
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </Container>
      </section>

      {/* 7. Manifeste */}
      <section aria-labelledby="manifesto" className="bg-orange py-24 text-ink lg:py-32">
        <Container>
          <h2 id="manifesto" className="max-w-5xl font-display text-display-xl font-black text-ink">
            <span className="block">{t("manifesto.line1")}</span>
            <span className="mt-4 block">{t("manifesto.line2")}</span>
          </h2>
        </Container>
      </section>

      {/* 8. Lettre d'information */}
      <section aria-labelledby="newsletter-title" className="py-20 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="newsletter-title" className="font-display text-display-md font-black text-ink">
              {t("newsletter.title")}
            </h2>
            <p className="mt-3 text-charcoal">{t("newsletter.text")}</p>
          </div>
          <div className="lg:col-span-7 lg:flex lg:justify-end">
            <NewsletterForm />
          </div>
        </Container>
      </section>
    </>
  );
}
