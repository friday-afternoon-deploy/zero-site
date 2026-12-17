import type { Metadata } from "next";
import { Power, Repeat, ScrewdriverIcon, Unlock } from "@/components/StepIcons";
import { ImageSlot } from "@/components/ImageSlot";
import { ModuleIcon } from "@/components/ModuleIcon";
import { LAYERS, PHONE_VIEWBOX } from "@/components/PhoneArt";
import { Reveal } from "@/components/Reveal";
import { ButtonLink, Container, PageHeader, SectionTitle } from "@/components/ui";
import { MODULE_ORDER, MODULES } from "@/content/catalog";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Modularité : comment ça marche",
  description:
    "Un châssis unique, quatre modules remplaçables, des pièces compatibles d'une génération à l'autre. Votre téléphone, vous pouvez l'ouvrir.",
  alternates: { canonical: "/modularite" },
};

const steps = [
  {
    icon: Power,
    title: "Éteindre",
    text: "Éteignez le téléphone et retirez la carte SIM si besoin.",
  },
  {
    icon: Unlock,
    title: "Ouvrir",
    text: "Dévissez les quatre vis de la coque avec l'outil fourni.",
  },
  { icon: Repeat, title: "Changer", text: "Déclipsez l'ancien module, clipsez le nouveau." },
  { icon: ScrewdriverIcon, title: "Refermer", text: "Revissez la coque et rallumez. C'est fait." },
];

export default function ModularitePage() {
  return (
    <>
      <PageHeader eyebrow="Modularité" title="Votre téléphone, vous pouvez l'ouvrir.">
        <p>
          Un ZERO n&apos;est pas un bloc scellé. C&apos;est un châssis et quatre modules. Quand une
          pièce s&apos;use, vous la changez. Le reste du téléphone continue.
        </p>
      </PageHeader>

      {/* Châssis unique */}
      <section aria-labelledby="chassis-title" className="py-16 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              id="chassis-title"
              eyebrow="Le châssis unique"
              title="Un seul châssis pour trois modèles."
            >
              <p>
                Tous les ZERO partagent la même structure. Les modules s&apos;y vissent et s&apos;y
                clipsent : il n&apos;y a aucune soudure. C&apos;est ce qui rend la réparation simple
                et les pièces disponibles longtemps.
              </p>
            </SectionTitle>
          </div>
          <ImageSlot image={images.modules} sizes="(min-width: 1024px) 600px, 100vw" />
        </Container>
      </section>

      {/* Les 4 modules */}
      <section aria-labelledby="modules-title" className="bg-sand py-16 lg:py-24">
        <Container>
          <SectionTitle
            id="modules-title"
            eyebrow="Les quatre modules"
            title="Ce qui s'use se remplace."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODULE_ORDER.map((m, i) => {
              const Art = LAYERS[m];
              return (
                <Reveal
                  as="li"
                  key={m}
                  delay={i * 0.06}
                  className="flex flex-col rounded-card border border-line bg-paper p-6"
                >
                  <svg viewBox={PHONE_VIEWBOX} className="mx-auto h-48 w-auto" aria-hidden>
                    <Art color="#EE6E00" accent="#B34700" />
                  </svg>
                  <div className="mt-6 flex items-center gap-3">
                    <ModuleIcon id={m} size={24} className="text-orange-deep" />
                    <h3 className="font-display text-display-sm font-bold text-ink">
                      {MODULES[m].name}
                    </h3>
                  </div>
                  <p className="mt-2 text-[0.95rem] text-charcoal">{MODULES[m].short}</p>
                  <p className="mt-2 text-small text-muted">{MODULES[m].description}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Compatibilité et outil */}
      <section aria-labelledby="compat-title" className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              id="compat-title"
              eyebrow="Compatibilité"
              title="D'une génération à l'autre."
            >
              <p>
                Les pièces sont conçues pour rester compatibles avec les modèles suivants. Une
                nouvelle caméra sort ? Vous l&apos;installez sur votre téléphone actuel.
              </p>
            </SectionTitle>
            <ImageSlot image={images.batterie} className="mt-8" />
          </div>
          <div>
            <SectionTitle eyebrow="L'outil fourni" title="Tout est dans la boîte." as="h2">
              <p>
                Chaque ZERO est livré avec son outil de démontage. Pas besoin d&apos;atelier ni de
                matériel spécialisé.
              </p>
            </SectionTitle>
            <ImageSlot image={images.coffret} className="mt-8" />
          </div>
        </Container>
      </section>

      {/* Mini-guide */}
      <section aria-labelledby="guide-title" className="bg-orange py-16 text-ink lg:py-24">
        <Container>
          <p className="text-small font-semibold uppercase tracking-eyebrow">Mini-guide</p>
          <h2 id="guide-title" className="mt-3 font-display text-display-lg font-black text-ink">
            Éteindre, ouvrir, changer, refermer.
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="border-t border-ink/30 pt-6">
                <div className="flex items-center justify-between">
                  <Icon />
                  <span className="font-display text-display-md font-black">{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-display-sm font-bold text-ink">{title}</h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/pieces" variant="ink">
              Trouver ma pièce
            </ButtonLink>
            <ButtonLink href="/reparation" variant="outline-ink">
              Voir les tutoriels
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
