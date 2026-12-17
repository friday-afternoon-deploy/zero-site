import type { Metadata } from "next";
import { ImageSlot } from "@/components/ImageSlot";
import { LogoStacked } from "@/components/Logo";
import { Container, PageHeader, SectionTitle } from "@/components/ui";
import { team } from "@/content/catalog";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "L'histoire de ZERO : des smartphones que l'on garde, que l'on répare et que l'on fait évoluer. Mission, vision, valeurs et équipe.",
  alternates: { canonical: "/a-propos" },
};

const values = [
  {
    name: "Transparence",
    proof: "Coque arrière transparente, composants visibles, prix lisibles.",
  },
  {
    name: "Durabilité",
    proof: "Châssis unique sans soudure, garantie de 2 à 3 ans, service de réparation.",
  },
  {
    name: "Fidélité",
    proof: "Pièces compatibles d'une génération à l'autre, programme de reprise.",
  },
  {
    name: "Responsabilité",
    proof:
      "Fabrication 100 % au Japon, 70 à 80 % d'énergies renouvelables, matériaux recyclés, emballage compostable.",
  },
];

const figures = [
  ["+59 %", "de ventes au-delà de nos prévisions la première année"],
  ["1er", "bénéfice du marché à notre lancement"],
  ["70 %", "de nos ventes réalisées en Asie"],
  ["6", "modèles sur un seul châssis"],
];

const choices = [
  [
    "Commencer petit",
    "Deux modèles au lancement, en Europe seulement.",
    "La sobriété vaut aussi pour la gestion.",
  ],
  [
    "Aller là où le marché grandit",
    "Entrée rapide en Asie, devenue notre premier marché.",
    "Une marque japonaise, pensée pour l'Asie.",
  ],
  [
    "Ouvrir à tous",
    "Lancement de Zero Base et Zero Base Asia, nos meilleures ventes.",
    "La durabilité n'est pas un luxe.",
  ],
  [
    "Prendre soin après la vente",
    "Garantie de 2 à 3 ans, réparation de qualité.",
    "Un téléphone fait pour durer.",
  ],
  [
    "Vendre en direct",
    "Boutique en ligne et boutiques spécialisées privilégiées.",
    "Un lien direct avec nos clients.",
  ],
  [
    "Refuser la guerre des prix",
    "Prix tenus quand les concurrents bradaient, relevés en Europe.",
    "Un prix juste, jamais sacrifié.",
  ],
  [
    "Innover chaque année",
    "R&D continue, gamme modernisée en autonomie et puissance.",
    "Durer, c'est aussi rester performant.",
  ],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="À propos"
        title="Un téléphone qui marche ne devrait pas finir à la poubelle."
      >
        <p>
          Tout commence par un constat simple : la plupart des téléphones sont remplacés alors
          qu&apos;ils fonctionnent encore. Une batterie fatiguée, un écran fissuré, et c&apos;est
          l&apos;appareil entier qui part. Nous avons voulu l&apos;inverse : changer la pièce,
          garder le téléphone.
        </p>
      </PageHeader>

      <section aria-labelledby="japon" className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <SectionTitle
            id="japon"
            eyebrow="Le choix du Japon"
            title="Fabriquer au même endroit, et bien."
          >
            <p>
              Nous fabriquons et assemblons tous nos téléphones au Japon, pour la qualité de
              fabrication, pour éviter le transport de pièces vers l&apos;Europe, et pour travailler
              au plus près des centrales de recyclage. C&apos;est aussi là que nous avons trouvé
              notre nom : ゼロ, « zéro » en japonais.
            </p>
          </SectionTitle>
          <div className="flex items-center gap-8 rounded-card bg-sand p-8 lg:p-10">
            <LogoStacked
              className="h-32 w-auto shrink-0 text-orange"
              title="Logo ZERO : fleur de kinmokusei au-dessus de ゼロ"
            />
            <div>
              <h2 className="font-display text-display-sm font-bold text-ink">
                La fleur de kinmokusei
              </h2>
              <p className="mt-2 text-[0.95rem] text-charcoal">
                L&apos;osmanthus, symbole de fidélité et de sincérité, stylisé en « X ». Ses quatre
                pétales évoquent les quatre modules les plus remplacés : batterie, écran, caméra,
                coque.
              </p>
            </div>
          </div>
          <ImageSlot
            image={images.atelier}
            className="lg:col-span-2"
            sizes="(min-width: 1280px) 1216px, 100vw"
          />
        </Container>
      </section>

      <section aria-labelledby="mission" className="bg-orange py-16 text-ink lg:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-small font-semibold uppercase tracking-eyebrow">Mission</p>
            <h2 id="mission" className="mt-3 font-display text-display-md font-black text-ink">
              Offrir des smartphones performants que l&apos;on garde, que l&apos;on répare et que
              l&apos;on fait évoluer, au lieu de les jeter.
            </h2>
          </div>
          <div>
            <p className="text-small font-semibold uppercase tracking-eyebrow">Vision</p>
            <p className="mt-3 font-display text-display-md font-black text-ink">
              Un marché du téléphone où la durée de vie compte autant que la puissance.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="values" className="py-16 lg:py-24">
        <Container>
          <SectionTitle id="values" eyebrow="Valeurs" title="Quatre valeurs, quatre preuves.">
            <p>
              Ni la marque la moins chère, ni la plus luxueuse : le juste prix, de 299 à 529 €, et
              une durée de vie bien supérieure.
            </p>
          </SectionTitle>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.name} className="bg-paper p-6">
                <dt className="font-display text-display-sm font-bold text-ink">{v.name}</dt>
                <dd className="mt-2 text-[0.95rem] text-charcoal">
                  <span className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
                    Preuve :{" "}
                  </span>
                  {v.proof}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="choix" className="border-t border-line py-16 lg:py-24">
        <Container>
          <SectionTitle id="choix" eyebrow="Nos choix" title="Ce que nous disons, nous le faisons.">
            <p>
              Chaque choix stratégique applique une de nos valeurs : c&apos;est ce qui rend la
              marque crédible.
            </p>
          </SectionTitle>
          <dl className="mt-10 grid gap-6 rounded-card bg-sand p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {figures.map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-display-lg font-black text-orange-deep">{n}</dd>
                <dd className="mt-1 text-[0.95rem] text-charcoal">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Nos choix stratégiques et ce qu&apos;ils disent de ZERO
              </caption>
              <thead>
                <tr className="border-b-2 border-orange">
                  <th scope="col" className="py-3 pr-4 font-semibold text-orange-deep">
                    Notre choix
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold text-orange-deep">
                    Ce que nous avons fait
                  </th>
                  <th scope="col" className="py-3 font-semibold text-orange-deep">
                    Ce que cela dit de ZERO
                  </th>
                </tr>
              </thead>
              <tbody>
                {choices.map(([c, done, says]) => (
                  <tr key={c} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                      {c}
                    </th>
                    <td className="py-3 pr-4 text-charcoal">{done}</td>
                    <td className="py-3 text-charcoal">{says}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section aria-labelledby="team" className="border-t border-line bg-sand py-16 lg:py-24">
        <Container>
          <SectionTitle id="team" eyebrow="L'équipe" title="Les personnes derrière ZERO." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} className="rounded-card border border-line bg-paper p-6">
                <div
                  className="flex aspect-square items-center justify-center rounded-card bg-sand font-display text-display-lg font-black text-orange-deep"
                  aria-hidden
                >
                  {m.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <h3 className="mt-4 font-display text-display-sm font-bold text-ink">{m.name}</h3>
                {m.role && <p className="mt-1 text-[0.95rem] text-charcoal">{m.role}</p>}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
