"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FadeIn } from "@/components/motion-primitives";
import { product } from "@/lib/site";

// ⭐ SIGNATURE device (one per site): 5-en-1 function selector.
// Crossfade adapted from motion-prompts #17 (key-remount fade: opacity 0 +
// y 8 → 1/0, 0.4s ease-out). Gap logged: no exemplar covers a product
// function selector — adaptation recorded in the task report.
const framing: Record<string, string> = {
  hacha: "object-[50%_18%]",
  martillo: "object-[50%_12%]",
  cuchillo: "object-[50%_78%]",
  pedernal: "object-[50%_45%]",
  silbato: "object-[50%_38%]",
};

export function FunctionSelector() {
  const [active, setActive] = useState(product.functions[0].id);
  const reduced = useReducedMotion();
  const current =
    product.functions.find((f) => f.id === active) ?? product.functions[0];

  return (
    <section id="producto" className="bg-musgo">
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden md:min-h-[560px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src="/media/hero-hacha.jpg"
              alt={`Detalle: ${current.label}`}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={`absolute inset-0 h-full w-full scale-110 object-cover ${framing[current.id]}`}
              loading="lazy"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-musgo/70 via-transparent to-transparent" />
        </div>

        <div className="px-5 py-12 md:px-12 md:py-16">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-widest text-brasa">
              Una herramienta, cinco trabajos
            </p>
          </FadeIn>
          <ul className="mt-6">
            {product.functions.map((f) => (
              <li key={f.id} className="hairline border-b">
                <button
                  type="button"
                  onClick={() => setActive(f.id)}
                  aria-expanded={active === f.id}
                  className={`display block w-full py-3 text-left text-4xl transition-colors md:text-5xl ${
                    active === f.id
                      ? "text-brasa"
                      : "text-hueso/50 hover:text-hueso"
                  }`}
                >
                  {f.label}
                </button>
                {active === f.id && (
                  <AnimatePresence>
                    <motion.p
                      key={f.id}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="pb-5 pr-4 text-base text-piedra"
                    >
                      {f.copy}
                    </motion.p>
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
