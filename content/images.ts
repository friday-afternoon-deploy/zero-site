/**
 * Photos de la marque (issues du dossier de communication).
 * Pour remplacer une photo : déposez le fichier dans /public/images, puis mettez à jour
 * `src`, `width` et `height` (dimensions réelles du fichier).
 * Si `src` vaut null, le site affiche un emplacement sable avec la légende `expected`.
 */
export type BrandImage = {
  src: string | null;
  width: number;
  height: number;
  alt: string;
  /** Légende de l'emplacement : la photo attendue. */
  expected: string;
};

export const images = {
  packaging: {
    src: "/images/packaging.jpg",
    width: 1600,
    height: 1600,
    alt: "Un smartphone ZERO de dos, coque transparente sable laissant voir la batterie gravée du logo, posé contre sa boîte en carton gravée, entouré de brins d'osmanthus orangés.",
    expected: "packaging.jpg : téléphone de dos sur sa boîte, fleurs d'osmanthus",
  },
  gamme: {
    src: "/images/gamme.jpg",
    width: 1600,
    height: 893,
    alt: "Quatre smartphones ZERO de dos, côte à côte : vert forêt à coque renforcée, métal brossé à circuits terracotta, anthracite et sable moucheté.",
    expected: "gamme.jpg : les quatre finitions vues de dos",
  },
  planche: {
    src: "/images/planche.jpg",
    width: 1600,
    height: 1600,
    alt: "Planche d'identité ZERO : le logo en vert forêt, sable et terracotta, la palette, des pictogrammes de réparation et le téléphone sur sa boîte.",
    expected: "planche.jpg : planche d'identité",
  },
  coffret: {
    src: "/images/coffret.jpg",
    width: 1600,
    height: 894,
    alt: "Le coffret ZERO ouvert sur une table en bois clair : le téléphone dans un calage en fibre moulée, le câble tressé, l'outil de démontage et le livret ensemencé.",
    expected: "coffret.jpg : coffret ouvert (téléphone, câble, outil)",
  },
  boite: {
    src: "/images/boite.jpg",
    width: 1600,
    height: 894,
    alt: "La boîte ZERO fermée, en carton brut, gravée du logo ゼロ, posée sur une table en bois clair.",
    expected: "boite.jpg : boîte fermée gravée du logo",
  },
  accessoires: {
    src: "/images/accessoires.jpg",
    width: 1600,
    height: 1600,
    alt: "Accessoires ZERO à plat : coques sable, transparente, grise et bleue Clean Oceans, pochette en papier, câble tressé et outils de démontage dans leur étui.",
    expected: "accessoires.jpg : coques, coque Clean Oceans, câble et outils",
  },
  cleanOceans: {
    src: "/images/coque-clean-oceans.jpg",
    width: 360,
    height: 660,
    alt: "La coque bleue ZERO x Clean Oceans, en plastique marin recyclé, marquée des deux logos.",
    expected: "coque-clean-oceans.jpg : la coque bleue",
  },
  ecran: {
    src: "/images/ecran-accueil.jpg",
    width: 1600,
    height: 1066,
    alt: "Un smartphone ZERO posé écran visible sur une table en bois clair, à côté d'un brin d'osmanthus : écran d'accueil sable avec l'horloge, des applications aux couleurs de la marque et le logo fleur en filigrane.",
    expected: "ecran-accueil.jpg : écran d'accueil allumé",
  },
  ecranPortrait: {
    src: "/images/ecran-accueil-portrait.jpg",
    width: 1060,
    height: 1325,
    alt: "Écran d'accueil d'un smartphone ZERO : horloge, applications Modules, Éco et Reprise, logo fleur en filigrane.",
    expected: "écran d'accueil, cadrage vertical",
  },
  modules: {
    src: "/images/modules-a-plat.jpg",
    width: 1600,
    height: 1066,
    alt: "Un smartphone ZERO démonté à plat sur du bois clair : le châssis avec l'écran, le module photo, la batterie gravée du logo, la coque transparente, quatre vis et l'outil de démontage.",
    expected: "modules-a-plat.jpg : téléphone démonté, modules côte à côte",
  },
  batterie: {
    src: "/images/changer-batterie.jpg",
    width: 1600,
    height: 1066,
    alt: "Deux mains retirent la batterie gravée du logo d'un smartphone ZERO ouvert ; la coque transparente et l'outil de démontage sont posés à côté.",
    expected: "changer-batterie.jpg : mains qui changent la batterie",
  },
  atelier: {
    src: "/images/atelier-japon.jpg",
    width: 1600,
    height: 900,
    alt: "Un atelier lumineux au Japon : sur une grande table en bois, des châssis de téléphones ZERO alignés dans des calages en fibre moulée, des bacs de modules triés et des outils.",
    expected: "atelier-japon.jpg : atelier d'assemblage",
  },
  livret: {
    src: "/images/livret-ensemence.jpg",
    width: 1600,
    height: 1066,
    alt: "Le livret en papier ensemencé, gaufré du logo ZERO, posé dans son calage en fibre moulée à côté d'un brin d'osmanthus.",
    expected: "livret-ensemence.jpg : livret ensemencé",
  },
  cleanOceansPlage: {
    src: "/images/clean-oceans-plage.jpg",
    width: 1600,
    height: 1066,
    alt: "La coque bleue ZERO x Clean Oceans posée sur le sable, au bord de l'eau, entre quelques galets.",
    expected: "clean-oceans-plage.jpg : la coque sur la plage",
  },
} satisfies Record<string, BrandImage>;

/** Photo de profil de chaque finition, quand elle existe. */
export const profileImages: Record<string, BrandImage> = {
  "vert-foret": {
    src: "/images/profil-vert-foret.jpg",
    width: 1200,
    height: 1600,
    alt: "Vu de profil, finition vert forêt : tranche, boutons latéraux et relief du module photo.",
    expected: "finition vert forêt, de profil",
  },
};

/** Photo de dos de chaque finition (identifiant de finition → image). */
export const finishImages: Record<string, BrandImage> = {
  "vert-foret": {
    src: "/images/finition-vert-foret.jpg",
    width: 412,
    height: 775,
    alt: "Vu de dos, finition vert forêt à coque renforcée : composants et batterie gravée du logo visibles sous la coque transparente.",
    expected: "finition vert forêt, de dos",
  },
  "metal-brosse": {
    src: "/images/finition-metal-brosse.jpg",
    width: 351,
    height: 775,
    alt: "Vu de dos, finition métal brossé recyclé : circuits terracotta et batterie gravée du logo visibles sous la coque transparente.",
    expected: "finition métal brossé, de dos",
  },
  anthracite: {
    src: "/images/finition-anthracite.jpg",
    width: 370,
    height: 775,
    alt: "Vu de dos, finition anthracite mat : composants et batterie gravée du logo visibles sous la coque fumée.",
    expected: "finition anthracite, de dos",
  },
  sable: {
    src: "/images/finition-sable.jpg",
    width: 388,
    height: 775,
    alt: "Vu de dos, finition composite recyclé sable moucheté : composants clairs et batterie gravée du logo.",
    expected: "finition sable, de dos",
  },
};
