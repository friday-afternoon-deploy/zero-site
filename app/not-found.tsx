import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-small font-semibold uppercase tracking-eyebrow text-orange-deep">
        Erreur 404
      </p>
      <h1 className="mt-4 font-display text-display-xl font-black text-ink">
        Cette page n&apos;existe pas.
      </h1>
      <p className="mt-4 text-charcoal">
        Le lien est peut-être ancien. Le reste du site, lui, fonctionne.
      </p>
      <ButtonLink href="/" className="mt-8">
        Retour à l&apos;accueil
      </ButtonLink>
    </Container>
  );
}
