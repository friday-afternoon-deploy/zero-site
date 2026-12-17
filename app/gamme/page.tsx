import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, PageHeader } from "@/components/ui";
import { GammeList } from "@/components/GammeList";

export const metadata: Metadata = {
  title: "La gamme",
  description:
    "Trois smartphones ZERO, un seul châssis. De 349 à 529 €, pour le grand public, les professionnels et les passionnés.",
  alternates: { canonical: "/gamme" },
};

export default function GammePage() {
  return (
    <>
      <PageHeader eyebrow="La gamme" title="Trois téléphones, un seul châssis.">
        <p>
          Tous nos modèles partagent le même châssis, le même module photo et la même architecture
          sans soudure : une pièce achetée pour un ZERO s&apos;adapte à tous les autres. Seuls la
          finition, la résistance et les composants changent : design sport, classique ou
          avant-garde pour le Zero Top. Choisissez votre région en haut de page : les prix
          s&apos;affichent en euros pour l&apos;Europe, en dollars pour l&apos;Asie.
        </p>
      </PageHeader>
      <Container className="py-12 lg:py-16">
        <Suspense>
          <GammeList />
        </Suspense>
      </Container>
    </>
  );
}
