import type { Metadata } from "next";
import { Clock, Hammer, Truck } from "lucide-react";
import { ImageSlot } from "@/components/ImageSlot";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ButtonLink, Container, PageHeader, SectionTitle, Tbc } from "@/components/ui";
import { tutorials } from "@/content/catalog";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Réparation et tutoriels",
  description:
    "Réparez vous-même votre ZERO avec nos tutoriels, ou confiez-le au service de réparation ZERO.",
  alternates: { canonical: "/reparation" },
};

export default function ReparationPage() {
  return (
    <>
      <PageHeader eyebrow="Réparation" title="Une panne ? Un module, cinq minutes.">
        <p>
          Deux façons de remettre votre ZERO en route. Dans les deux cas, vous gardez votre
          téléphone.
        </p>
      </PageHeader>

      <Container className="pt-12 lg:pt-16">
        <ImageSlot
          image={{ ...images.batterie, height: 800 }}
          priority
          sizes="(min-width: 1280px) 1216px, 100vw"
        />
      </Container>

      <Container className="grid gap-5 py-12 md:grid-cols-2 lg:py-16">
        <section aria-labelledby="diy" className="flex flex-col rounded-card bg-sand p-8 lg:p-10">
          <Hammer size={32} strokeWidth={1.5} className="text-orange-deep" aria-hidden />
          <h2 id="diy" className="mt-6 font-display text-display-md font-black text-ink">
            Je répare moi-même
          </h2>
          <p className="mt-3 text-charcoal">
            Commandez la pièce, suivez le tutoriel, utilisez l&apos;outil fourni avec votre
            téléphone. Aucune soudure, aucune colle.
          </p>
          <ButtonLink href="/pieces" className="mt-auto self-start" style={{ marginTop: "2rem" }}>
            Trouver ma pièce
          </ButtonLink>
        </section>
        <section
          aria-labelledby="service"
          className="flex flex-col rounded-card border border-line p-8 lg:p-10"
        >
          <Truck size={32} strokeWidth={1.5} className="text-orange-deep" aria-hidden />
          <h2 id="service" className="mt-6 font-display text-display-md font-black text-ink">
            ZERO répare pour moi
          </h2>
          <p className="mt-3 text-charcoal">
            Envoyez-nous votre téléphone avec l&apos;étiquette prépayée. Nous changeons le module et
            vous le renvoyons.
          </p>
          <dl className="mt-4 space-y-1 text-[0.95rem]">
            <div className="flex gap-2">
              <dt className="text-muted">Délai de réparation :</dt>
              <dd>
                <Tbc />
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-muted">Tarif hors garantie :</dt>
              <dd>
                <Tbc />
              </dd>
            </div>
          </dl>
          <ButtonLink
            href="/aide#contact"
            variant="outline"
            className="mt-auto self-start"
            style={{ marginTop: "2rem" }}
          >
            Demander une réparation
          </ButtonLink>
        </section>
      </Container>

      <section aria-labelledby="tutos" className="border-t border-line py-16 lg:py-24">
        <Container>
          <SectionTitle id="tutos" eyebrow="Tutoriels" title="Un tutoriel par module." />
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {tutorials.map((t) => (
              <li
                key={t.slug}
                id={t.slug}
                className="scroll-mt-28 rounded-card border border-line p-6 lg:p-8"
              >
                <div className="flex items-center justify-between">
                  <ModuleIcon id={t.module} className="text-orange-deep" />
                  <span className="flex items-center gap-1 text-small text-muted">
                    <Clock size={16} strokeWidth={1.5} aria-hidden /> {t.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-display-sm font-bold text-ink">{t.title}</h3>
                <ol className="mt-4 list-inside list-decimal space-y-1 text-charcoal marker:font-semibold marker:text-orange-deep">
                  {t.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="mt-4 text-small text-muted">
                  Vidéo et photos pas à pas : <Tbc />
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
