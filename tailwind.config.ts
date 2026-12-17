import type { Config } from "tailwindcss";

/**
 * Design tokens ZERO — voir le dossier de communication, section « Système visuel ».
 * Ne jamais poser de texte blanc ou sable sur `orange` : utiliser `ink`.
 * Sur fond clair, les textes orange utilisent `orange-deep`.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      colors: {
        orange: { DEFAULT: "#EE6E00", deep: "#B34700", "deep-sand": "#A34000" },
        ink: "#24160D",
        sand: "#E9E2D4",
        paper: "#F4EFE6",
        charcoal: "#333333",
        ocean: { DEFAULT: "#24477A", light: "#DCE4EF" },
        line: "#D6CDBB",
        muted: "#5C5650",
      },
      fontFamily: {
        display: [
          "var(--font-zen)",
          "var(--font-zen-ja)",
          "Zen Kaku Gothic New",
          "Hiragino Sans",
          "Yu Gothic",
          "sans-serif",
        ],
        sans: [
          "var(--font-inter)",
          "var(--font-zen-ja)",
          "Zen Kaku Gothic New",
          "Hiragino Sans",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        // Échelle 72 / 48 / 32 / 22 / 17 / 13 px, réduite sur mobile avec clamp()
        "display-xl": ["clamp(2.75rem, 1.6rem + 4.6vw, 4.5rem)", { lineHeight: "1.05" }],
        "display-lg": ["clamp(2.125rem, 1.5rem + 2.4vw, 3rem)", { lineHeight: "1.1" }],
        "display-md": ["clamp(1.625rem, 1.35rem + 1.1vw, 2rem)", { lineHeight: "1.15" }],
        "display-sm": ["clamp(1.25rem, 1.15rem + 0.4vw, 1.375rem)", { lineHeight: "1.2" }],
        body: ["1.0625rem", { lineHeight: "1.6" }],
        small: ["0.8125rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        card: "6px",
      },
      maxWidth: {
        site: "1280px",
        prose: "68ch",
      },
      letterSpacing: {
        eyebrow: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;
