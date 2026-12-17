# ZERO ゼロ · site vitrine et e-commerce (démonstration)

Site de la marque ZERO, smartphones Android modulables, réparables et fabriqués au Japon.
Signature : `zero waste. 100% modular.`

Stack : Next.js 16 (App Router), TypeScript, Tailwind CSS 3, Framer Motion, next-intl, Lucide React.

## Lancer le site

Il faut Node.js 20 ou plus récent.

```bash
npm install
```

```bash
npm run dev
```

Ouvrez ensuite http://localhost:3000.

Les autres commandes :

| Commande                                  | Rôle                  |
| ----------------------------------------- | --------------------- |
| `npm run build` puis `npm start`          | Version de production |
| `npm run lint`                            | ESLint                |
| `npm run format` / `npm run format:check` | Prettier              |

Adresse publique du site (utilisée pour le sitemap, l'Open Graph et les données structurées) : variable
d'environnement `NEXT_PUBLIC_SITE_URL` (par défaut `https://www.zero-modular.example`).

## Où modifier quoi

| Je veux changer…                                                               | Fichier                                                                                                                     |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Modèles, prix, finitions, phrases clés, fiche technique, FAQ d'un modèle       | `content/products.ts`                                                                                                       |
| Textes des publics (Grand public, Professionnels, Passionnés)                  | `content/products.ts` (`AUDIENCES`)                                                                                         |
| Pièces détachées (prix), modules, accessoires, tutoriels, FAQ générale, équipe | `content/catalog.ts`                                                                                                        |
| Photos de la marque                                                            | `content/images.ts` + fichiers dans `public/images/`                                                                        |
| Pages listées dans la recherche et le sitemap                                  | `content/site.ts`                                                                                                           |
| Textes de la navigation, du pied de page, du bandeau cookies et de l'accueil   | `messages/fr.json`, `messages/en.json`, `messages/ja.json`                                                                  |
| Textes des autres pages                                                        | directement dans `app/<page>/page.tsx`                                                                                      |
| Couleurs, polices, échelle typographique                                       | `tailwind.config.ts` (design tokens) et `app/globals.css`                                                                   |
| Logo                                                                           | `components/Logo.tsx`, puis `node scripts/build-logos.mjs` pour régénérer `public/brand/*.svg` et le favicon `app/icon.svg` |

### Données inconnues

Une donnée non fournie reste vide (`null`, ou champ absent) et n'est pas affichée : une ligne de fiche technique
inconnue est masquée, la garantie affiche « 2 à 3 ans selon le modèle », un rôle d'équipe absent n'apparaît pas.
Il suffit de renseigner la valeur dans `content/` pour qu'elle apparaisse. Un prix à `null` s'affiche « Prix à
venir » : l'article peut être ajouté au panier, mais il n'est pas compté dans le total (le panier le signale).

### Ajouter les photos

1. Copiez le fichier dans `public/images/` (ex. `public/images/packaging.jpg`).
2. Dans `content/images.ts`, renseignez `src: "/images/packaging.jpg"` ainsi que `width` et `height` réels.

`next/image` sert alors la photo en AVIF ou WebP aux bonnes tailles. Tant que `src` vaut `null`, un emplacement
sable au bon format indique la photo attendue. Les photos actuelles viennent du dossier de communication ;
chaque finition a sa photo de dos (`finishImages`, recadrée depuis `gamme.jpg`). Les vues Écran et Modules
utilisent `ecran-accueil-portrait.jpg` et `modules-a-plat.jpg`. Pour la vue Profil, seule la finition vert forêt
a sa photo (`profileImages`) ; ajoutez-y les autres finitions quand vous les aurez. L'animation des modules
reste dessinée en SVG (`components/PhoneArt.tsx`).

## Langues

- Français par défaut. L'anglais couvre la navigation, le pied de page, le bandeau cookies et la page d'accueil.
  Le japonais couvre la navigation, le bandeau cookies, le hero et le manifeste. Les clés absentes retombent
  sur l'anglais, puis sur le français (`i18n/request.ts`).
- La langue est mémorisée dans le cookie `NEXT_LOCALE` (sélecteur dans l'en-tête), sans changer les adresses des pages.

### Ajouter une langue (ex. allemand)

1. Ajoutez `"de"` dans `locales` et `localeNames` (`i18n/config.ts`).
2. Créez `messages/de.json` en reprenant les clés de `messages/fr.json`.
3. Dans `i18n/request.ts`, chargez `messages/de.json` (sur le modèle de `ja`).
4. Pour traduire une page qui n'utilise pas encore les traductions, remplacez ses textes par
   `const t = await getTranslations("maPage")` et ajoutez les clés dans chaque fichier `messages/*.json`.

## Régions et prix

Le sélecteur de région (en-tête) choisit la devise : **Europe en euros**, **Asie en dollars américains**.
Les trois modèles sont proposés dans les deux régions. Le choix est mémorisé dans le navigateur (`zero-region`).

- `price` (dans `content/products.ts`) : prix en Europe, en euros TVA incluse.
- `asiaPriceEur` (facultatif) : prix de référence en Asie, en euros, s'il diffère (Zero Top : 479 €).
- `EUR_TO_USD` : taux de conversion euro → dollar (actuellement 1,17). Les prix en Asie sont calculés à partir
  du prix de référence et arrondis au dollar. Changez le taux à cet endroit et tout le site suit, panier compris.

## Accessibilité et couleurs

- Texte sur aplat orange `#EE6E00` : toujours `ink` `#24160D` (5,7:1).
- Texte orange sur fond clair : `orange-deep` `#B34700` (4,8:1 sur `paper`). Sur fond `sand`, `#B34700` n'atteint
  que 4,3:1 : le site applique automatiquement `#A34000` (5:1) dans les sections sable (`app/globals.css`, token
  `orange-deep-sand`).
- Anneau de focus `orange-deep`, lien d'évitement « Aller au contenu », animations coupées si l'utilisateur
  a activé « réduire les animations » (l'animation des modules devient une image fixe).

## Polices

Zen Kaku Gothic New et Inter sont auto-hébergées (pas de requête vers Google à l'affichage, pas de décalage de
mise en page). Pour Zen Kaku, seuls les caractères latins et les glyphes ゼロ sont embarqués (`app/fonts/`).
La police japonaise complète n'est chargée que pour la version japonaise.

## Démonstration

Aucun paiement, aucun envoi : le tunnel `/commande` se termine sur `/commande/confirmation`, clairement indiquée
comme démonstration. Les formulaires (lettre d'information, reprise, contact) valident les champs puis affichent un
message, sans rien enregistrer. Le panier, la région et le choix des cookies restent dans le navigateur.
