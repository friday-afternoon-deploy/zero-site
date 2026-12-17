import type { Metadata } from "next";
import { Factory, Leaf, Package, Recycle } from "lucide-react";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, Tbc } from "@/components/ui";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Nos engagements",
  description:
    "Fabrication 100 % au Japon, 70 à 80 % d'énergies renouvelables, matériaux recyclés, emballage compostable.",
  alternates: { canonical: "/engagements" },
};

const blocks = [
  {
    icon: Factory,
    eyebrow: "Fabrication",
    title: "100 % au Japon.",
    points: [
      "Qualité : un savoir-faire industriel reconnu et des contrôles à chaque étape.",
      "Pas d'aller-retour de pièces vers l'Europe pour l'assemblage : tout est fabriqué et assemblé au même endroit.",
      "Proximité des centrales de recyclage japonaises, qui traitent les téléphones et modules repris.",
    ],
  },
  {
    icon: Leaf,
    eyebrow: "Énergie",
    title: "70 à 80 % d'énergies renouvelables.",
    points: ["Part d'énergies renouvelables dans notre production : 70 à 80 %."],
    tbc: "Sources d'énergie détaillées (solaire, hydraulique…) :",
  },
  {
    icon: Recycle,
    eyebrow: "Matériaux",
    title: "Recyclés, ou d'une filière contrôlée.",
    points: [
      "Coques en composite ou plastique recyclé, cadre en métal brossé recyclé selon les modèles.",
      "Les matériaux neufs proviennent d'une filière contrôlée.",
    ],
    tbc: "Part de matériaux recyclés par modèle :",
  },
  {
    icon: Package,
    eyebrow: "Emballage",
    title: "Une boîte compostable.",
    points: [
      "Boîte en carton et fibre moulée, sans plastique.",
      "Un livret ensemencé de graines de kinmokusei : plantez-le, il fleurit.",
    ],
  },
];

export default function EngagementsPage() {
  return (
    <>
      <PageHeader eyebrow="Engagements" title="Ce que nous faisons, et comment le vérifier.">
        <p>Pas de promesse vague. Quatre engagements, chacun avec ses preuves.</p>
      </PageHeader>
      <Container className="py-12 lg:py-16">
        <ul className="grid gap-5 md:grid-cols-2">
          {blocks.map(({ icon: Icon, eyebrow, title, points, tbc }, i) => (
            <Reveal
              as="li"
              key={eyebrow}
              delay={(i % 2) * 0.06}
              className={
                i === 0
                  ? "rounded-card bg-orange p-8 text-ink lg:p-10"
                  : "rounded-card bg-sand p-8 lg:p-10"
              }
            >
              <Icon
                size={32}
                strokeWidth={1.5}
                className={i === 0 ? "text-ink" : "text-orange-deep"}
                aria-hidden
              />
              <p
                className={`mt-6 text-small font-semibold uppercase tracking-eyebrow ${i === 0 ? "text-ink" : "text-orange-deep"}`}
              >
                {eyebrow}
              </p>
              <h2 className="mt-2 font-display text-display-md font-black text-ink">{title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {tbc && (
                <p className="mt-4 text-small">
                  {tbc} <Tbc />
                </p>
              )}
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <ImageSlot image={images.boite} />
          <ImageSlot image={images.coffret} />
          <ImageSlot image={images.atelier} />
          {/* Recadré au format 16:9 pour s'aligner sur la photo voisine. */}
          <ImageSlot image={{ ...images.livret, height: 900 }} />
        </div>
      </Container>
    </>
  );
}
