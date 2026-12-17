import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mentions légales, confidentialité et cookies",
  description:
    "Mentions légales, politique de confidentialité et gestion des cookies du site ZERO.",
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalPage() {
  const h2 = "mt-12 font-display text-display-md font-black text-ink scroll-mt-24";
  return (
    <>
      <PageHeader eyebrow="Informations légales" title="Mentions légales" />
      <Container className="max-w-3xl py-12">
        <div className="max-w-prose space-y-4 text-charcoal">
          <h2 className={h2.replace("mt-12", "")}>Éditeur du site</h2>
          <p>ZERO ゼロ, smartphones modulables fabriqués au Japon.</p>
          <h2 className={h2}>Site de démonstration</h2>
          <p>
            Ce site est une démonstration. Aucune commande n&apos;est passée, aucun paiement
            n&apos;est demandé et les formulaires n&apos;envoient aucune donnée.
          </p>
          <h2 id="confidentialite" className={h2}>
            Confidentialité
          </h2>
          <p>
            Le panier, la région et la langue choisies sont enregistrés uniquement dans votre
            navigateur (stockage local et cookie de langue). Aucune donnée n&apos;est transmise à un
            serveur dans cette démonstration.
          </p>
          <h2 id="cookies" className={h2}>
            Cookies
          </h2>
          <p>Cookies et stockages nécessaires, déposés sans consentement :</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>NEXT_LOCALE : langue choisie (1 an).</li>
            <li>
              zero-cart, zero-region, zero-cookie-consent : panier, région et choix concernant les
              cookies (stockage local).
            </li>
          </ul>
          <p>
            Mesure d&apos;audience : uniquement avec votre accord. Vous pouvez changer d&apos;avis à
            tout moment avec le lien « Gérer les cookies » en bas de chaque page.
          </p>
        </div>
      </Container>
    </>
  );
}
