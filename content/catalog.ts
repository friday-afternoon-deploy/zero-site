/**
 * Pièces détachées, accessoires, tutoriels, FAQ et équipe.
 * Les prix et durées inconnus valent `null` (affichés « [à compléter] »).
 */
import { products, type ModuleId } from "./products";

export const MODULES: Record<
  ModuleId,
  { name: string; short: string; replaceTime: string; tutorial: string; description: string }
> = {
  batterie: {
    name: "Batterie",
    short: "La pièce qui s'use en premier. Changez-la, gardez le reste.",
    replaceTime: "environ 5 minutes",
    tutorial: "changer-la-batterie",
    description: "Se déclipse après avoir retiré la coque. Aucune colle.",
  },
  ecran: {
    name: "Écran",
    short: "Un écran fissuré ne condamne plus le téléphone.",
    replaceTime: "environ 10 minutes",
    tutorial: "changer-l-ecran",
    description: "Tenu par des vis et un seul connecteur.",
  },
  camera: {
    name: "Caméra",
    short: "Passez à une caméra plus récente sans changer de téléphone.",
    replaceTime: "environ 5 minutes",
    tutorial: "changer-la-camera",
    description: "Un module unique, branché sur le châssis.",
  },
  coque: {
    name: "Coque",
    short: "Une nouvelle couleur, ou une coque neuve après une chute.",
    replaceTime: "environ 2 minutes",
    tutorial: "changer-la-coque",
    description: "Transparente, vissée, remplaçable en premier.",
  },
};

export const MODULE_ORDER: ModuleId[] = ["batterie", "ecran", "camera", "coque"];

export type Part = {
  id: string;
  productSlug: string;
  module: ModuleId;
  name: string;
  price: number | null;
};

/** Une pièce par module et par modèle. Prix : [à compléter]. */
export const parts: Part[] = products.flatMap((p) =>
  MODULE_ORDER.map((m) => ({
    id: `${p.slug}-${m}`,
    productSlug: p.slug,
    module: m,
    name: `${MODULES[m].name} ${p.name}`,
    price: null,
  })),
);

export type Accessory = {
  id: string;
  name: string;
  category: "Coques et protections" | "Câbles" | "Outils";
  description: string;
  material: string;
  price: number | null;
  ocean?: boolean;
};

export const accessories: Accessory[] = [
  {
    id: "coque-transparente",
    name: "Coque de protection transparente",
    category: "Coques et protections",
    description: "Garde les composants visibles, protège des chocs du quotidien.",
    material: "Plastique recyclé",
    price: null,
  },
  {
    id: "coque-clean-oceans",
    name: "Coque ZERO x Clean Oceans",
    category: "Coques et protections",
    description:
      "Coque bleue frappée du logo ゼロ. 100 % des revenus nets reversés à Clean Oceans.",
    material: "Plastique marin recyclé",
    price: null,
    ocean: true,
  },
  {
    id: "verre-trempe",
    name: "Verre trempé",
    category: "Coques et protections",
    description: "Protège l'écran. Pose sans bulles avec le gabarit fourni.",
    material: "Verre recyclé",
    price: null,
  },
  {
    id: "cable-tresse",
    name: "Câble USB-C tressé",
    category: "Câbles",
    description: "Gaine tressée en fibres naturelles, embouts renforcés.",
    material: "Fibres naturelles",
    price: null,
  },
  {
    id: "outil-demontage",
    name: "Outil de démontage",
    category: "Outils",
    description: "Le même que dans la boîte. Pour un second foyer ou un atelier.",
    material: "Acier et bois",
    price: null,
  },
  {
    id: "kit-atelier",
    name: "Kit atelier",
    category: "Outils",
    description: "Tournevis de précision, spatule et tapis magnétique pour les réparations.",
    material: "Acier, bois et fibre moulée",
    price: null,
  },
];

export const tutorials = MODULE_ORDER.map((m) => ({
  slug: MODULES[m].tutorial,
  module: m,
  title: `Changer ${m === "ecran" ? "l'écran" : m === "batterie" ? "la batterie" : m === "camera" ? "la caméra" : "la coque"}`,
  duration: MODULES[m].replaceTime,
  steps: [
    "Éteindre le téléphone.",
    "Ouvrir avec l'outil fourni.",
    "Changer le module.",
    "Refermer et rallumer.",
  ],
}));

export type FaqItem = { q: string; a: string };
export const faq: { topic: string; items: FaqItem[] }[] = [
  {
    topic: "Garantie",
    items: [
      {
        q: "Quelle est la durée de la garantie ?",
        a: "Nos téléphones sont garantis 2 à 3 ans selon le modèle. La durée exacte figure sur chaque fiche produit.",
      },
      {
        q: "Ouvrir mon téléphone annule-t-il la garantie ?",
        a: "Non. Votre téléphone, vous pouvez l'ouvrir. Changer un module avec une pièce ZERO ne remet pas en cause la garantie.",
      },
    ],
  },
  {
    topic: "Compatibilité des pièces",
    items: [
      {
        q: "Une pièce d'un modèle va-t-elle sur un autre ?",
        a: "Les six modèles partagent un seul châssis. L'outil « Trouver ma pièce » vous indique la pièce exacte pour votre modèle.",
      },
      {
        q: "Les pièces resteront-elles compatibles avec les futurs modèles ?",
        a: "C'est notre engagement : les pièces sont conçues pour rester compatibles d'une génération à l'autre.",
      },
    ],
  },
  {
    topic: "Reprise",
    items: [
      {
        q: "Reprenez-vous les téléphones d'autres marques ?",
        a: "Oui, toutes marques. Vous recevez un bon d'achat et une étiquette d'envoi prépayée.",
      },
      {
        q: "Que deviennent les téléphones repris ?",
        a: "Les modules en bon état sont contrôlés et réutilisés. Les autres matériaux partent dans une filière de recyclage contrôlée.",
      },
    ],
  },
  {
    topic: "Livraison",
    items: [
      {
        q: "Quels sont les délais de livraison ?",
        a: "Délais : [à compléter]. Le colis est une boîte compostable, sans plastique.",
      },
    ],
  },
  {
    topic: "Retours",
    items: [
      {
        q: "Puis-je retourner mon téléphone ?",
        a: "Vous disposez d'un délai légal de rétractation de 14 jours en Europe. Conditions détaillées : [à compléter].",
      },
    ],
  },
];

export const team = [
  { name: "Thomas Genebrier Guillet", role: "[rôle à compléter]" },
  { name: "Veronica Zanei", role: "[rôle à compléter]" },
  { name: "Dylan Marsigaglia", role: "[rôle à compléter]" },
  { name: "Amine Felfel", role: "[rôle à compléter]" },
];
