import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Políticas de venta y retracto | ${site.brand}`,
  description:
    "Condiciones de venta, garantía y derecho de retracto para compras a distancia en Colombia.",
  robots: { index: false }, // draft — se indexa cuando pase revisión legal
};

// ⚠ BORRADOR (ecommerce playbook §6): la redacción final de garantía/retracto
// la valida el Corporate & Legal Advisor con fuentes — no improvisar aquí.
export default function Politicas() {
  return (
    <>
      <main className="mx-auto max-w-2xl px-5 py-16">
        <p className="inline-block rounded-sm bg-brasa/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brasa">
          Documento en revisión
        </p>
        <h1 className="display mt-4 text-4xl text-hueso">
          Políticas de venta y retracto
        </h1>
        <div className="mt-8 space-y-6 text-base text-piedra">
          <p>
            Vendemos a distancia dentro de Colombia y el pago va por link seguro
            de Wompi, con confirmación por chat o email antes del despacho. Como
            comprador te amparan la garantía legal y el derecho de retracto
            previstos en el Estatuto del Consumidor colombiano.
          </p>
          <p>
            El texto completo de estas políticas (plazos, condiciones y
            procedimiento) está en revisión y se publicará aquí antes del
            lanzamiento de la tienda. Mientras tanto, cualquier duda sobre
            cambios, garantía o devoluciones se atiende por chat o escribiendo a
            contacto@filoandino.com.
          </p>
        </div>
        <a href="/" className="mt-10 inline-block text-sm font-semibold text-brasa hover:underline">
          ← Volver a la tienda
        </a>
      </main>
      <Footer />
    </>
  );
}
