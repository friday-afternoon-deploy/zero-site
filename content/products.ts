/**
 * La gamme ZERO. Modifiez ici les modèles, les prix et les textes.
 * Toute donnée inconnue reste "[à compléter]" : elle s'affiche discrètement sur le site.
 */

export const TBC = "[à compléter]";

export type Region = "europe" | "asie";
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
  markets: Region[];
  audience: Audience;
  usage: string;
  finishes: Finish[];
  /** Prix en euros par marché. */
  prices: Partial<Record<Region, number>>;
  tagline: string;
  design: "Sport" | "Avant-garde" | "Classique";
  description: string;
  /** Durée exacte de garantie du modèle (la marque annonce 2 à 3 ans selon le modèle). */
  warrantyYears: string;
  /** Fiche technique : ne jamais inventer de chiffres. */
  specs: { label: string; value: string }[];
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

export const REGIONS: Record<Region, { label: string; pitch: string[] }> = {
  europe: {
    label: "Europe",
    pitch: [
      "Un design sobre, qui montre ce qu'il contient.",
      "Réparable par vous, module par module.",
      "Fabriqué au Japon avec 70 à 80 % d'énergies renouvelables.",
    ],
  },
  asie: {
    label: "Asie",
    pitch: [
      "Une fiabilité pensée pour durer plusieurs années.",
      "Une autonomie qui tient la journée de travail.",
      "Le savoir-faire japonais au juste prix.",
    ],
  },
};

const baseSpecs = (): { label: string; value: string }[] => [
  { label: "Batterie", value: TBC },
  { label: "Écran", value: TBC },
  { label: "Caméra principale", value: TBC },
  { label: "Processeur", value: TBC },
  { label: "Mémoire et stockage", value: TBC },
  { label: "Système", value: "Android" },
  { label: "Résistance à l'eau et à la poussière", value: TBC },
  { label: "Poids", value: TBC },
];

const commonFaq = [
  {
    q: "Les pièces seront-elles compatibles avec le prochain modèle ?",
    a: "Oui. Les six modèles partagent le même châssis, et nous concevons les nouvelles pièces pour qu'elles restent compatibles d'une génération à l'autre.",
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
    markets: ["europe"],
    audience: "professionnels",
    usage: "Professionnels exigeants",
    finishes: [{ id: "vert-foret", name: "Vert forêt, coque renforcée", color: "#2F5B34" }],
    prices: { europe: 499 },
    tagline: "Grande autonomie, résiste aux chocs, à l'eau et à la poussière.",
    design: "Sport",
    description:
      "Pour les chantiers, le terrain et les journées longues. Sa coque renforcée protège les modules, et chaque pièce se remplace en quelques minutes.",
    warrantyYears: TBC,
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
    markets: ["europe", "asie"],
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
    prices: { europe: 529, asie: 479 },
    tagline: "Notre modèle le plus puissant, au design avant-garde.",
    design: "Avant-garde",
    description:
      "Nos meilleurs composants, visibles sous la coque transparente. Et quand une génération plus rapide arrive, vous changez le module, pas le téléphone.",
    warrantyYears: TBC,
    specs: baseSpecs(),
    faq: [
      {
        q: "Pourquoi le prix est-il différent en Europe et en Asie ?",
        a: "Le prix tient compte des frais de distribution et des taxes propres à chaque marché. Le téléphone est le même.",
      },
      ...commonFaq,
    ],
  },
  {
    slug: "zero-asia",
    name: "Zero Asia",
    markets: ["asie"],
    audience: "professionnels",
    usage: "Professionnels exigeants",
    finishes: [{ id: "anthracite", name: "Anthracite mat, design classique", color: "#3A3A3A" }],
    prices: { asie: 429 },
    tagline: "Puissance et autonomie équilibrées pour le haut de gamme asiatique.",
    design: "Classique",
    description:
      "Un téléphone de travail fiable, assez puissant pour vos outils, assez endurant pour vos déplacements.",
    warrantyYears: TBC,
    specs: baseSpecs(),
    faq: commonFaq,
  },
  {
    slug: "zero-pro-asia",
    name: "Zero Pro Asia",
    markets: ["asie"],
    audience: "professionnels",
    usage: "Professionnels",
    finishes: [{ id: "anthracite", name: "Anthracite mat", color: "#3A3A3A" }],
    prices: { asie: 349 },
    tagline: "La plus grande autonomie de la gamme, pour travailler toute la journée.",
    design: "Classique",
    description:
      "Pensé pour tenir plusieurs jours loin d'une prise. Et quand la batterie s'use, vous la changez en cinq minutes.",
    warrantyYears: TBC,
    specs: baseSpecs(),
    faq: commonFaq,
  },
  {
    slug: "zero-base",
    name: "Zero Base",
    markets: ["europe"],
    audience: "grand-public",
    usage: "Grand public",
    finishes: [{ id: "sable", name: "Composite recyclé sable", color: "#E4DCCB" }],
    prices: { europe: 349 },
    tagline: "Un téléphone complet qui évolue module par module.",
    design: "Sport",
    description:
      "Tout ce qu'il faut au quotidien. Plus tard, changez la caméra ou la batterie : le reste du téléphone continue.",
    warrantyYears: TBC,
    specs: baseSpecs(),
    faq: commonFaq,
  },
  {
    slug: "zero-base-asia",
    name: "Zero Base Asia",
    markets: ["asie"],
    audience: "grand-public",
    usage: "Grand public",
    finishes: [{ id: "sable", name: "Composite recyclé sable", color: "#E4DCCB" }],
    prices: { asie: 299 },
    tagline: "La porte d'entrée dans l'univers ZERO, notre modèle le plus vendu.",
    design: "Classique",
    description:
      "Le même châssis que toute la gamme, au prix le plus doux. Un premier ZERO que vous pourrez garder longtemps.",
    warrantyYears: TBC,
    specs: baseSpecs(),
    faq: commonFaq,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Prix affiché selon la région choisie (ou le premier marché du modèle). */
export function priceFor(p: Product, region: Region): { price: number; region: Region } {
  if (p.prices[region] !== undefined) return { price: p.prices[region]!, region };
  const r = p.markets[0];
  return { price: p.prices[r]!, region: r };
}

export function formatPrice(value: number | null | undefined) {
  if (value === null || value === undefined) return TBC;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}
