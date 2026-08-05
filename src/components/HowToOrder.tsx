import { FadeIn } from "@/components/motion-primitives";

// Device: timeline rail — the real 3-step Tier-1 order flow (chatbot + Wompi
// payment links + email, ecommerce playbook §0; pivot 2026-08-05). Steps
// stagger i*0.1 per motion-prompts #1.
const steps = [
  {
    title: "Pulsa Comprar",
    copy: "El botón Comprar abre el pago seguro de Wompi (Nequi, tarjeta o PSE).",
  },
  {
    title: "Cuéntanos tu dirección",
    copy: "El chat (burbuja abajo a la derecha) o un email a contacto@filoandino.com — te respondemos con envío y guía.",
  },
  {
    title: "Recibe tu hacha",
    copy: "Despachamos con transportadora y te compartimos la guía de seguimiento por el mismo chat.",
  },
];

export function HowToOrder() {
  return (
    <section id="pedir" className="bg-kraft px-5 pb-20 text-tinta md:px-10">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 className="display text-4xl text-tinta md:text-5xl">
            Así de simple es pedirla
          </h2>
        </FadeIn>
        <ol className="mt-10 grid gap-0 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-t-2 border-tinta/15 pr-6 pt-6">
              <span className="absolute -top-[9px] left-0 h-4 w-4 rounded-full bg-brasa" aria-hidden />
              <FadeIn delay={i * 0.1}>
                <p className="text-sm font-semibold uppercase tracking-widest text-tinta/50">
                  Paso {i + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-base text-tinta/75">{step.copy}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
