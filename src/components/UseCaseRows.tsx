import { FadeIn } from "@/components/motion-primitives";

// Device: alternating 2-col media/text rows that FLIP sides (design-standards
// device menu — Dropi/Hostinger reference). Quiet FadeIns only.
const rows = [
  {
    title: "Fuego cuando más lo necesitas",
    copy: "El pedernal de ferrocerio saca chispa con lluvia, viento o frío. Enciende la fogata sin depender de encendedores que fallan mojados.",
    img: "/media/detail-chispas.jpg",
    alt: "Chispas de pedernal encendiendo yesca en el bosque",
  },
  {
    title: "Campamento armado con una sola herramienta",
    copy: "Corta leña menuda con el filo, clava las estacas con la cabeza para prillar y deja el cuchillo auxiliar a mano en el estuche. Menos peso en la mochila, más resuelto en el monte.",
    img: "/media/lifestyle-campamento.jpg",
    alt: "Campamento en bosque andino al atardecer",
  },
];

export function UseCaseRows() {
  return (
    <section className="overflow-x-clip bg-noche">
      {rows.map((row, i) => (
        <div
          key={row.title}
          className={`grid items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-14 md:px-10 md:py-20 ${
            i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          <FadeIn x={i % 2 === 0 ? -40 : 40} y={0}>
            <img
              src={row.img}
              alt={row.alt}
              width={1400}
              height={930}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-sm border border-hueso/10 object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="display max-w-md text-4xl text-hueso md:text-5xl">
              {row.title}
            </h2>
            <p className="mt-5 max-w-md text-lg text-piedra">{row.copy}</p>
          </FadeIn>
        </div>
      ))}
    </section>
  );
}
