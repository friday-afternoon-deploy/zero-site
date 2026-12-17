/**
 * La gamme ZERO. Modifiez ici les modèles, les prix et les textes.
 * Une donnée inconnue reste vide (null ou absente) : elle n'est pas affichée sur le site.
 * Ne jamais inventer de chiffres.
 */

export type Region = "europe" | "asie";
export type Currency = "EUR" | "USD";
export type Audience = "grand-public" | "professionnels" | "passionnes";
export type ModuleId = "batterie" | "ecran" | "camera" | "coque";

export type Finish = {
  id: string;
  name: string;
  /** Couleur principale de la finition (pastille et illustration). */
  color: string;
  /** Couleur d'accent éventuelle (ex. terracotta). */
  accent?: string;
};

export type Product = {
  slug: string;
  name: string;
  audience: Audience;
  usage: string;
  finishes: Finish[];
  /** Prix en Europe, en euros, TVA incluse. */
  price: number;
  /** Prix de référence en Asie, en euros, s'il diffère du prix européen (converti en dollars à l'affichage). */
  asiaPriceEur?: number;
  tagline: string;
  design: "Sport" | "Avant-garde" | "Classique";
  description: string;
  /** Durée exacte de garantie du modèle, si connue (la marque annonce 2 à 3 ans selon le modèle). */
  warrantyYears?: string;
  /** Fiche technique : seules les valeurs connues sont affichées. Ne jamais inventer de chiffres. */
  specs: { label: string; value: string | null }[];
  faq: { q: string; a: string }[];
};

export const AUDIENCES: Record<Audience, { label: string; promise: string; intro: string }> = {
  "grand-public": {
    label: "Grand public",
    promise: "Le bon téléphone, pour longtemps.",
    intro: "Un téléphone complet, simple à garder et à réparer.",
  },
  professionnels: {
    label: "Professionnels",
    promise: "Une panne ? Un module, cinq minutes.",
    intro: "De l'autonomie, de la robustesse, et pas d'immobilisation.",
  },
  passionnes: {
    label: "Passionnés",
    promise: "La puissance, sans rien cacher.",
    intro: "Nos meilleurs composants, visibles sous la coque transparente.",
  },
};

const baseSpecs = (): Product["specs"] => [
  { label: "Batterie", value: null },
  { label: "Écran", value: null },
  { label: "Caméra principale", value: null },
  { label: "Processeur", value: null },
  { label: "Mémoire et stockage", value: null },
  { label: "Système", value: "Android" },
  { label: "Résistance à l'eau et à la poussière", value: null },
  { label: "Poids", value: null },
];

const commonFaq = [
  {
    q: "Les pièces seront-elles compatibles avec le prochain modèle ?",
    a: "Oui. Tous les modèles partagent le même châssis, et nous concevons les nouvelles pièces pour qu'elles restent compatibles d'une génération à l'autre.",
  },
  {
    q: "Faut-il un outil spécial pour changer un module ?",
    a: "L'outil de démontage est fourni dans la boîte. Aucune soudure, aucune colle : les modules se vissent et se déclipsent.",
  },
];

export const products: Product[] = [
  {
    slug: "zero-extreme",
    name: "Zero Extreme",
    audience: "professionnels",
    usage: "Professionnels exigeants",
    finishes: [{ id: "vert-foret", name: "Vert forêt, coque renforcée", color: "#2F5B34" }],
    price: 499,
    tagline: "Grande autonomie, résiste aux chocs, à l'eau et à la poussière.",
    design: "Sport",
    description:
      "Pour les chantiers, le terrain et les journées longues. Sa coque renforcée protège les modules, et chaque pièce se remplace en quelques minutes.",
    specs: baseSpecs(),
    faq: [
      {
        q: "La coque renforcée se remplace-t-elle comme les autres ?",
        a: "Oui. Elle se dévisse avec l'outil fourni, comme sur tous les modèles ZERO.",
      },
      ...commonFaq,
    ],
  },
  {
    slug: "zero-top",
    name: "Zero Top",
    audience: "passionnes",
    usage: "Passionnés de technologie",
    finishes: [
      {
        id: "metal-brosse",
        name: "Métal brossé recyclé, accents terracotta",
        color: "#A9A8A2",
        accent: "#C2643F",
      },
    ],
    price: 529,
    asiaPriceEur: 479,
    tagline: "Notre modèle le plus puissant, au design avant-garde.",
    design: "Avant-garde",
    description:
      "Nos meilleurs composants, visibles sous la coque transparente. Et quand une génération plus rapide arrive, vous changez le module, pas le téléphone.",
    specs: baseSpecs(),
    faq: [...commonFaq],
  },
  {
    slug: "zero-base",
    name: "Zero Base",
    audience: "grand-public",
    usage: "Grand public",
    finishes: [{ id: "sable", name: "Composite recyclé sable", color: "#E4DCCB" }],
    price: 349,
    tagline: "Un téléphone complet qui évolue module par module.",
    design: "Sport",
    description:
      "Tout ce qu'il faut au quotidien. Plus tard, changez la caméra ou la batterie : le reste du téléphone continue.",
    specs: baseSpecs(),
    faq: commonFaq,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const REGIONS: Record<Region, { label: string; currency: Currency; priceNote: string }> = {
  europe: { label: "Europe", currency: "EUR", priceNote: "Prix Europe, TVA incluse" },
  asie: { label: "Asie", currency: "USD", priceNote: "Prix Asie, en dollars américains" },
};

/**
 * Taux de conversion euro → dollar américain, utilisé pour tous les prix en Asie.
 * Mettez-le à jour ici : tout le site suit.
 */
export const EUR_TO_USD = 1.17;

/** Montant à afficher dans la région choisie (euros en Europe, dollars arrondis à l'unité en Asie). */
export function regionalPrice(eur: number, region: Region, asiaPriceEur?: number) {
  return region === "asie" ? Math.round((asiaPriceEur ?? eur) * EUR_TO_USD) : eur;
}

export function formatMoney(amount: number, currency: Currency = "EUR") {
  const digits = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "fr-FR", {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

/** Prix formaté dans la région choisie (Europe par défaut). */
export function formatPrice(eur: number, region: Region = "europe", asiaPriceEur?: number) {
  return formatMoney(regionalPrice(eur, region, asiaPriceEur), REGIONS[region].currency);
}
