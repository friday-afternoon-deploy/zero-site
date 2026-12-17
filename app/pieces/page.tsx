import type { Metadata } from "next";
import { Suspense } from "react";
import { PartFinder } from "@/components/PartFinder";
import { Container, PageHeader, SectionTitle, TextLink } from "@/components/ui";
import { MODULE_ORDER, MODULES } from "@/content/catalog";
import { ModuleIcon } from "@/components/ModuleIcon";

export const metadata: Metadata = {
  title: "Pièces détachées",
  description:
    "Batterie, écran, caméra, coque : trouvez la pièce compatible avec votre ZERO, son prix et le temps de remplacement.",
  alternates: { canonical: "/pieces" },
};

export default function PiecesPage() {
  return (
    <>
      <PageHeader eyebrow="Pièces détachées" title="Trouver ma pièce.">
        <p>Une panne ? Un module, cinq minutes. Choisissez votre modèle et la pièce à changer.</p>
      </PageHeader>
      <Container className="py-12 lg:py-16">
        <Suspense>
          <PartFinder />
        </Suspense>
      </Container>
      <section aria-labelledby="all-modules" className="border-t border-line py-16">
        <Container>
          <SectionTitle
            id="all-modules"
            eyebrow="Disponibles pour tous les modèles"
            title="Quatre modules, trois téléphones."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MODULE_ORDER.map((m) => (
              <li key={m} className="rounded-card border border-line p-6">
                <ModuleIcon id={m} className="text-orange-deep" />
                <h3 className="mt-4 font-display text-display-sm font-bold text-ink">
                  {MODULES[m].name}
                </h3>
                <p className="mt-2 text-[0.95rem] text-charcoal">{MODULES[m].short}</p>
                <p className="mt-3 text-small text-muted">
                  Remplacement : {MODULES[m].replaceTime}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-charcoal">
            Vous préférez ne pas le faire vous-même ?{" "}
            <TextLink href="/reparation">ZERO répare pour vous</TextLink>.
          </p>
        </Container>
      </section>
    </>
  );
}
