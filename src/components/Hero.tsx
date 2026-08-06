"use client";

import { BuyCta } from "@/components/BuyCta";
import { FadeIn, WordsPullUp } from "@/components/motion-primitives";
import { formatCop, product, site } from "@/lib/site";

// Device: oversized-type hero (motion-prompts #1 choreography + #2 giant
// words-pull-up). Noise texture per #8 (section variant).
export function Hero() {
  return (
    <section className="noise relative overflow-hidden bg-noche bg-[url(/media/bosque-andino-bg.jpg)] bg-cover bg-center">
      {/* Legibility overlay: anchor the headline on the bright dawn paramo
          (sits ABOVE the bg image, BELOW the header + grid). */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-noche/70 via-noche/30 to-transparent" />
      <header className="relative z-10 flex items-center justify-between px-5 py-5 md:px-10">
        <FadeIn y={-20} delay={0} duration={0.6}>
          <span className="display text-xl tracking-wide text-hueso">
            Filo<span className="text-brasa">Andino</span>
          </span>
        </FadeIn>
        <FadeIn y={-20} delay={0.1} duration={0.6}>
          <a
            href="#pedir"
            className="hidden text-sm font-semibold text-piedra underline-offset-4 hover:text-hueso hover:underline sm:block"
          >
            Compra segura con Wompi
          </a>
        </FadeIn>
      </header>

      <div className="relative z-10 grid gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.2fr_1fr] md:items-center md:px-10 md:pb-24">
        <div>
          <h1 className="display text-[17vw] leading-[0.9] text-hueso md:text-[9.5vw]">
            <WordsPullUp text="HACHA TÁCTICA" delay={0.15} />
            <span className="block text-brasa">
              <WordsPullUp text="7 EN 1" delay={0.35} />
            </span>
          </h1>
          <FadeIn delay={0.35} y={20}>
            <p className="mt-6 max-w-md text-lg text-piedra">
              Siete herramientas en un solo cuerpo de acero forjado, negro en su
              totalidad. 35 cm × 14 cm. Para camping y ruta.
            </p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <BuyCta />
              <span className="text-lg font-semibold text-hueso">
                {formatCop(product.priceCop)}
                <span className="ml-2 text-sm font-normal text-piedra">
                  envíos en {site.city}
                </span>
              </span>
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.6} y={30}>
          <div className="relative z-10">
            <img
              src="/media/hero-hacha.png"
              alt={`${product.name} sobre suelo de bosque`}
              width={880}
              height={1100}
              className="mx-auto aspect-[4/5] w-full max-w-md"
              fetchPriority="high"
            />
          </div>
        </FadeIn>
      </div>

      {/* Legibility scrim toward the fold */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-black/40" />
    </section>
  );
}
