"use client";
import { useSyncExternalStore } from "react";
import { ButtonLink, DemoNotice } from "./ui";

type Order = { ref: string; firstName: string; email: string };

function read(): string | null {
  return sessionStorage.getItem("zero-last-order");
}

export function OrderConfirmation() {
  const raw = useSyncExternalStore(
    () => () => {},
    read,
    () => null,
  );
  const order: Order | null = raw ? JSON.parse(raw) : null;
  return (
    <div className="max-w-2xl">
      <DemoNotice>
        Cette page de confirmation est une démonstration. Aucune commande n&apos;a été enregistrée,
        aucun e-mail envoyé.
      </DemoNotice>
      <h2 className="mt-8 font-display text-display-md font-black text-ink">
        {order ? `Merci, ${order.firstName}.` : "Merci."}
      </h2>
      {order && (
        <p className="mt-3 text-charcoal">
          Référence fictive : <strong>{order.ref}</strong>. Dans la version réelle, un récapitulatif
          serait envoyé à {order.email}.
        </p>
      )}
      <p className="mt-3 text-charcoal">
        Votre ZERO arriverait dans une boîte compostable, avec son outil de démontage.
      </p>
      <ButtonLink href="/" variant="outline" className="mt-8">
        Retour à l&apos;accueil
      </ButtonLink>
    </div>
  );
}
