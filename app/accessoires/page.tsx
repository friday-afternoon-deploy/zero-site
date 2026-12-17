import type { Metadata } from "next";
import { AccessoryGrid } from "@/components/AccessoryGrid";
import { ImageSlot } from "@/components/ImageSlot";
import { Container, PageHeader } from "@/components/ui";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Accessoires",
  description:
    "Coques et verres trempés recyclés, câbles tressés en fibres naturelles, outils de démontage.",
  alternates: { canonical: "/accessoires" },
};

export default function AccessoiresPage() {
  return (
    <>
      <PageHeader eyebrow="Accessoires" title="Peu d'accessoires. Des accessoires qui durent.">
        <p>
          Coques et verres recyclés, câbles tressés en fibres naturelles, outils pour réparer
          vous-même.
        </p>
      </PageHeader>
      <Container className="py-12 lg:py-16">
        <ImageSlot
          image={images.accessoires}
          className="mb-12"
          sizes="(min-width: 1280px) 1184px, 100vw"
        />
        <AccessoryGrid />
      </Container>
    </>
  );
}
