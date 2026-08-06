import { FadeIn } from "@/components/motion-primitives";
import { product } from "@/lib/site";

// ⭐ SIGNATURE device (one per site): 7-en-1 function grid (pivot 2026-08-05;
// was a single-image crossfade selector). Now one card per function, image
// FIRST per Owner feedback 2026-08-05 (Turno 2). Reuses FadeIn only — no new
// motion patterns. Image map keyed by function id (matches site.ts).
const FEATURE_IMAGES: Record<
  "hacha" | "pedernal" | "silbato" | "cuchillo" | "estuche" | "cortador" | "cabeza",
  string
> = {
  hacha: "/media/feat-1-hacha.jpg",
  pedernal: "/media/feat-2-pedernal.jpg",
  silbato: "/media/feat-3-silbato.jpg",
  cuchillo: "/media/feat-4-cuchillo.jpg",
  estuche: "/media/feat-5-estuche.jpg",
  cortador: "/media/feat-6-cortador.jpg",
  cabeza: "/media/feat-7-cabeza.jpg",
};

export function FunctionSelector() {
  return (
    <section id="producto" className="bg-musgo px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-brasa">
            Una herramienta, siete trabajos
          </p>
          <h2 className="display mt-3 text-3xl text-hueso md:text-5xl">
            Cada función, a la vista
          </h2>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {product.functions.map((fn, i) => (
            <FadeIn key={fn.id} y={20} delay={i * 0.05}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-hueso/10">
                <img
                  src={FEATURE_IMAGES[fn.id]}
                  alt={`${product.name} — ${fn.label}`}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  width={860}
                  height={1147}
                />
              </div>
              <h3 className="mt-4 display text-xl text-hueso md:text-2xl">
                {fn.label}
              </h3>
              <p className="mt-2 text-base text-piedra">{fn.copy}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}