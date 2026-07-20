# AI Rules — Filo Andino (Hacha Táctica one-product store)

This is a **Next.js 16 App Router** app (NOT Vite — the original Dyad scaffold was replaced
2026-07-19, task `T-20260719-01`). TypeScript + Tailwind CSS v4. **Static export**
(`output: "export"` → `out/`); there is no server runtime.

Spec + guideline: `D:\AI Team\Agents\Web Dev Builder\Playbooks\ecommerce-apps-playbook.md`
(**Tier 1** — sell without a store: static catalog, order intent goes to WhatsApp, NO cart,
NO checkout code. Do not add cart/checkout/payment logic without a new task).

## Stack rules
- Routes live in `src/app/*`. Interactive components are `"use client"`; pages stay server
  components so `metadata` works.
- Styling: Tailwind utilities only. The palette is defined ONCE in `src/app/globals.css`
  `@theme` (noche/musgo/hueso/piedra/brasa/kraft/tinta). Rebrand = swap that block. Never
  hardcode raw hex in components.
- Fonts: Anton (display) + Barlow (body), **local woff2** in `src/fonts/` via
  `next/font/local` (`src/lib/fonts.ts`). NEVER add Google-Fonts CDN, Inter, or Geist.
- Animation: `motion/react`. Every effect must respect `prefers-reduced-motion`
  (see `src/components/motion-primitives.tsx` — reuse FadeIn/WordsPullUp, don't reinvent).
- **Every fact on the page comes from `src/lib/site.ts`** (price, product functions, WhatsApp
  number, brand). Never hardcode prices/claims in components; never invent specs, stats,
  shipping promises, or legal copy.
- `site.whatsappNumber` is a PLACEHOLDER until the Owner provides the real number.
- Package manager: pnpm. Verify with `npx tsc --noEmit` + `pnpm build`.

## Media
- Files in `public/media/`. Current images are Higgsfield-generated INTERIM media — replace
  with real supplier photos (Dropi listing 916272) before launch; keep the same filenames.
- Media rule: ≤1400px, ≤150KB, `loading="lazy"` (hero excepted).

## Legal
- `/politicas` is a flagged DRAFT. Final retracto/garantía copy comes from the Corporate &
  Legal Advisor — do not extend or "improve" legal text here.
