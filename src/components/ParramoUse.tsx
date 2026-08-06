import { FadeIn } from "@/components/motion-primitives";

// Páramo-use section (Pass 4, Turno 1): fogata proof point between Hero and
// FunctionSelector. Reuses FadeIn only (no new motion). Copy per task spec.
export function ParramoUse() {
  return (
    <section className="bg-tinta/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <FadeIn y={20} duration={0.6}>
            <img
              src="/media/detail-chispas.jpg"
              alt="Chispa de pedernal en fogata de páramo al amanecer"
              className="w-full max-h-[480px] rounded-sm border border-hueso/10 object-cover"
              loading="lazy"
            />
          </FadeIn>
          <FadeIn y={20} delay={0.15} duration={0.6}>
            <h2 className="display text-3xl text-hueso md:text-5xl">
              Fogata en 30 segundos, aunque llueva.
            </h2>
            <p className="mt-4 max-w-md text-lg text-piedra">
              Pedernal lateral con barra de magnesio. Chispa garantizada a 3.000 m
              de altitud, viento y humedad no la apagan.
            </p>
            <a
              href="#pedir"
              className="mt-4 inline-block text-brasa underline-offset-4 hover:underline"
            >
              Ver cómo se enciende →
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}