import type { Metadata } from "next";
import { Container, PageHeader, SectionTitle } from "@/components/ui";
import { TradeInForm } from "@/components/TradeInForm";

export const metadata: Metadata = {
  title: "Programme de reprise",
  description:
    "Faites reprendre votre ancien téléphone, toutes marques : bon d'achat, étiquette prépayée, composants réutilisés ou recyclés.",
  alternates: { canonical: "/reprise" },
};

const afterlife = [
  {
    title: "Contrôlés",
    text: "Chaque téléphone reçu est examiné module par module dans notre atelier au Japon.",
  },
  {
    title: "Réutilisés",
    text: "Les modules en bon état sont testés puis proposés comme pièces de remplacement reconditionnées.",
  },
  {
    title: "Recyclés",
    text: "Les autres matériaux partent dans une filière de recyclage contrôlée, partenaire de nos centrales de recyclage.",
  },
];

export default function ReprisePage() {
  return (
    <>
      <PageHeader eyebrow="Reprise" title="Faire reprendre mon téléphone.">
        <p>
          Votre ancien téléphone vaut encore quelque chose. Toutes marques. Trois étapes, un bon
          d&apos;achat.
        </p>
      </PageHeader>
      <Container className="grid gap-12 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <TradeInForm />
        </div>
        <aside className="lg:col-span-5" aria-labelledby="afterlife-title">
          <SectionTitle
            id="afterlife-title"
            eyebrow="Et après ?"
            title="Ce que deviennent les composants."
            as="h2"
          />
          <ol className="mt-8 space-y-6">
            {afterlife.map((a, i) => (
              <li key={a.title} className="flex gap-4 border-t border-line pt-5">
                <span className="font-display text-display-md font-black text-orange-deep">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-display-sm font-bold text-ink">{a.title}</h3>
                  <p className="mt-1 text-charcoal">{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </Container>
    </>
  );
}
