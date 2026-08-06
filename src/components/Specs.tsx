import { FadeIn } from "@/components/motion-primitives";

// Specs section — dimensions image (Owner-supplied specs.png 2026-08-05) + a
// one-line summary. Reuses FadeIn only. Mounted between ParramoUse and
// FunctionSelector so the size claim lands BEFORE the per-function grid.
export function Specs() {
  return (
    <section className="bg-noche py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <FadeIn>
          <h2 className="display text-3xl text-hueso md:text-5xl">
            35 cm × 14 cm. Cabe en la mochila.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-piedra">
            Acero forjado con acabado en bronce. Mango de caucho de alta
            resistencia. Peso balanceado para prillar firme sin clavar la
            muñeca.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <img
            src="/media/specs-dimensions.png"
            alt="Dimensiones de la Hacha Táctica: 35 cm de largo, 14 cm de ancho, estuche 16.5 × 15 cm, pedernal 7.5 cm"
            className="mx-auto mt-10 w-full max-w-3xl rounded-sm border border-hueso/10"
            loading="lazy"
            width={1600}
            height={1200}
          />
        </FadeIn>
      </div>
    </section>
  );
}