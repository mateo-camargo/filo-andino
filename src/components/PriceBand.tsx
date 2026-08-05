"use client";

import { motion } from "motion/react";
import { BuyCta } from "@/components/BuyCta";
import { formatCop, product } from "@/lib/site";

// Device: light kraft band + big real-number moment. Section-overlap rounded
// top per motion-prompts #9; price enters with #16's blur-in (blur 10→0,
// y 20→0, 1s) — the one loud entrance outside the selector.
export function PriceBand() {
  return (
    <section
      id="precio"
      className="relative z-10 -mt-8 rounded-t-[40px] bg-kraft px-5 py-16 text-tinta sm:rounded-t-[50px] md:rounded-t-[60px] md:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-tinta/60">
          Precio único, sin letra menuda
        </p>
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="rm display mt-4 text-7xl text-tinta md:text-[9rem]"
        >
          {formatCop(product.priceCop)}
        </motion.p>
        <p className="mx-auto mt-6 max-w-xl text-lg text-tinta/75">
          Las {product.functions.length} funciones en un solo cuerpo de acero
          forjado. El pago va por link seguro de Wompi; el costo y tiempo de
          envío a tu ciudad lo confirmamos en el chat antes de pagar.
        </p>
        <div className="mt-8 flex justify-center">
          <BuyCta label="Comprar — COP 79.000" />
        </div>
      </div>
    </section>
  );
}
