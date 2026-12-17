// Génère les fichiers SVG du logo (public/brand) et le favicon (app/icon.svg)
// à partir des tracés de components/Logo.tsx.
// Usage : node scripts/build-logos.mjs
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../components/Logo.tsx", import.meta.url), "utf8");
const flower = src.match(/FLOWER_PATH =\s*"([^"]+)"/)[1];
const katakana = src.match(/KATAKANA_PATH =\s*"([^"]+)"/)[1];
const stacked = src.match(/KATAKANA_STACKED = "([^"]+)"/)[1];

const colors = { orange: "#EE6E00", sand: "#E9E2D4", ink: "#24160D", anthracite: "#333333" };
const out = (name, svg) => writeFileSync(new URL(name, import.meta.url), svg + "\n");

for (const [name, c] of Object.entries(colors)) {
  out(
    `../public/brand/logo-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 584"><title>ZERO ゼロ</title><path d="${flower}" fill="${c}" fill-rule="evenodd"/><path d="${katakana}" transform="${stacked}" fill="${c}"/></svg>`,
  );
  out(
    `../public/brand/mark-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 377"><title>ZERO</title><path d="${flower}" fill="${c}" fill-rule="evenodd"/></svg>`,
  );
}
// Favicon : fleur orange sur carré papier.
out(
  "../app/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 450 457"><rect x="-40" y="-40" width="450" height="457" rx="80" fill="#F4EFE6"/><path d="${flower}" fill="#EE6E00" fill-rule="evenodd"/></svg>`,
);
console.log("Logos générés.");
