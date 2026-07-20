"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// motion-prompts pattern #1 — FadeIn wrapper, exact params:
// viewport once + 50px margin, duration 0.7, ease [0.25, 0.1, 0.25, 1].
// Reduced-motion handling lives in <MotionConfig reducedMotion="user">
// (layout.tsx): transform animations are disabled there while the DOM stays
// IDENTICAL between server and client — branching to a plain <div> here
// caused a hydration mismatch for reduced-motion users (caught 2026-07-19).
export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`rm ${className ?? ""}`}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px" }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

// motion-prompts pattern #2 — words-pull-up: split on spaces, each word
// y 20→0, stagger 0.08s, once. Same MotionConfig note as above.
export function WordsPullUp({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap ${className ?? ""}`}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden pr-[0.25em]">
          <motion.span
            className="rm inline-block"
            initial={{ y: "1.1em", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: delay + i * 0.08,
              duration: 0.5,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
