import { products } from "./products";

/** Pages du site : utilisées par la recherche, le plan du site et le pied de page. */
export const pages = [
  { href: "/", title: "Accueil", keywords: "zero accueil" },
  { href: "/gamme", title: "La gamme", keywords: "modèles téléphones prix choisir" },
  {
    href: "/modularite",
    title: "Modularité : comment ça marche",
    keywords: "modules châssis ouvrir démontage",
  },
  {
    href: "/pieces",
    title: "Pièces détachées",
    keywords: "batterie écran caméra coque trouver ma pièce",
  },
  { href: "/accessoires", title: "Accessoires", keywords: "coque verre trempé câble outil" },
  {
    href: "/reprise",
    title: "Programme de reprise",
    keywords: "reprise bon d'achat recyclage ancien téléphone",
  },
  {
    href: "/reparation",
    title: "Réparation et tutoriels",
    keywords: "réparer tutoriel panne service",
  },
  {
    href: "/clean-oceans",
    title: "ZERO x Clean Oceans",
    keywords: "océan plastique marin coque bleue",
  },
  {
    href: "/engagements",
    title: "Nos engagements",
    keywords: "japon énergie renouvelable matériaux emballage",
  },
  { href: "/a-propos", title: "À propos", keywords: "histoire mission valeurs équipe kinmokusei" },
  { href: "/aide", title: "Aide et contact", keywords: "faq garantie livraison retours contact" },
  { href: "/panier", title: "Panier", keywords: "panier commande" },
  { href: "/mentions-legales", title: "Mentions légales", keywords: "cookies confidentialité" },
];

export const searchIndex = [
  ...products.map((p) => ({
    href: `/gamme/${p.slug}`,
    title: p.name,
    keywords: `${p.usage} ${p.tagline} ${p.finishes.map((f) => f.name).join(" ")}`,
    type: "Modèle",
  })),
  ...pages.map((p) => ({ ...p, type: "Page" })),
];
