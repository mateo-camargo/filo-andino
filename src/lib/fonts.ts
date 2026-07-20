import localFont from "next/font/local";

// Local woff2 only (design-standards rule 4) — files copied from @fontsource
// packages into src/fonts by scripts/sync-fonts.mjs (runs on postinstall-free
// setup; re-run manually after pnpm install if fonts change).
export const anton = localFont({
  src: "../fonts/anton-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
  preload: true,
});

export const barlow = localFont({
  src: [
    { path: "../fonts/barlow-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/barlow-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-barlow",
  display: "swap",
  preload: false,
});
