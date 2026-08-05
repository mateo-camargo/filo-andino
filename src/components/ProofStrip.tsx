import { formatCop, product } from "@/lib/site";

// Device: hairline proof strip — REAL facts only (no invented stats).
const items = [
  `${product.functions.length} funciones en 1`,
  `${formatCop(product.priceCop)} precio único`,
  "Pago seguro Wompi · te respondemos por chat o email",
  "Despacho desde Colombia",
];

export function ProofStrip() {
  return (
    <section className="hairline border-y bg-noche">
      <ul className="grid divide-y divide-hueso/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {items.map((item) => (
          <li
            key={item}
            className="px-5 py-4 text-center text-sm font-semibold uppercase tracking-wider text-piedra"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
