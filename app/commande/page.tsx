import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Commande", robots: { index: false } };

export default function CommandePage() {
  return (
    <>
      <PageHeader eyebrow="Commande · démonstration" title="Finaliser ma commande" />
      <Container className="py-12">
        <CheckoutForm />
      </Container>
    </>
  );
}
