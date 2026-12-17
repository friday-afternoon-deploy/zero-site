import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Panier", robots: { index: false } };

export default function PanierPage() {
  return (
    <>
      <PageHeader eyebrow="Panier" title="Votre panier" />
      <Container className="py-12">
        <CartView />
      </Container>
    </>
  );
}
