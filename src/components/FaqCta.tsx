import { BuyCta } from "@/components/BuyCta";
import { FadeIn } from "@/components/motion-primitives";

// Devices: FAQ editorial rows (native <details>, no JS) + split CTA panel.
const faqs = [
  {
    q: "¿Cómo pago?",
    a: "Pulsa el botón Comprar y abre el pago seguro de Wompi (Nequi, tarjeta o PSE). El link se abre en una pestaña nueva.",
  },
  {
    q: "¿Cuánto tarda en llegar?",
    a: "Depende de tu ciudad. Antes de que pagues te confirmamos en el chat el costo y el tiempo estimado del envío con transportadora.",
  },
  {
    q: "¿Y si me arrepiento o llega con un problema?",
    a: "Te responde una persona por chat o email. Aplican la garantía y el derecho de retracto de la ley colombiana — el detalle está en nuestras políticas.",
  },
  {
    q: "¿El link de pago ya está listo?",
    a: "Lo confirmamos por chat o email en cuanto lo habilitas; si el botón muestra “Pendiente”, el link de Wompi para esta referencia aún no se ha publicado.",
  },
];

export function FaqCta() {
  return (
    <>
      <section id="faq" className="bg-noche px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_2fr]">
          <FadeIn>
            <h2 className="display text-4xl text-hueso md:text-5xl">
              Preguntas de siempre
            </h2>
          </FadeIn>
          <div>
            {faqs.map((f, i) => (
              <FadeIn key={f.q} delay={i * 0.1}>
                <details className="hairline group border-b py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-hueso [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="ml-4 text-brasa transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-base text-piedra">{f.a}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="noise relative mx-5 mb-16 overflow-hidden rounded-sm bg-musgo md:mx-10">
        <div className="relative z-10 grid items-center gap-8 px-6 py-14 md:grid-cols-2 md:px-14 md:py-20">
          <FadeIn>
            <h2 className="display text-5xl text-hueso md:text-7xl">
              Llévatela <span className="text-brasa">al monte</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <BuyCta />
              <a
                href="#producto"
                className="rounded-full border-2 border-hueso/40 px-6 py-3 text-base font-semibold text-hueso hover:bg-hueso/10"
              >
                Ver las 7 funciones
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
