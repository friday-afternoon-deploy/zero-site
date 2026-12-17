import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Confirmation de commande (démonstration)",
  robots: { index: false },
};

export default function ConfirmationPage() {
  return (
    <>
      <PageHeader eyebrow="Commande · démonstration" title="Commande confirmée (démonstration)" />
      <Container className="py-12">
        <OrderConfirmation />
      </Container>
    </>
  );
}
