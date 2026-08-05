import { mailLink, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="hairline border-t bg-noche px-5 py-10 md:px-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <span className="display text-lg text-hueso">
          Filo<span className="text-brasa">Andino</span>
        </span>
        <nav className="flex flex-wrap gap-6 text-sm text-piedra">
          <a
            href={mailLink(
              "Consulta desde filoandino.com",
              "Hola, quiero consultar sobre el Hacha Táctica.",
            )}
            className="hover:text-hueso"
          >
            {site.contactEmail}
          </a>
          <a href="/politicas" className="hover:text-hueso">
            Políticas y retracto
          </a>
        </nav>
      </div>
      <p className="mt-6 text-xs text-piedra/70">
        © 2026 {site.brand}. Vendemos en Colombia; el pedido se confirma por
        chat o email y el pago va por link seguro de Wompi.
      </p>
    </footer>
  );
}