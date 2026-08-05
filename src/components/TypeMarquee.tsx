"use client";

import { useEffect, useRef } from "react";

// Device: oversized-type band. Motion: motion-prompts #4 scroll-driven
// marquee — two rows, opposite directions, array tripled, offset factor 0.3,
// passive listener. Reduced motion ⇒ static rows. (Pivot 2026-08-05: 7 functions.)
const words = ["HACHA", "PEDERNAL", "SILBATO", "CUCHILLO", "ESTUCHE", "CORTADOR", "PRILLAR"];
const row = [...words, ...words, ...words];

export function TypeMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1 = useRef<HTMLDivElement>(null);
  const row2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section || !row1.current || !row2.current) return;
      const top = section.offsetTop;
      const offset = (window.scrollY - top + window.innerHeight) * 0.3;
      row1.current.style.transform = `translateX(${offset - 200}px)`;
      row2.current.style.transform = `translateX(${-(offset - 200)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b bg-noche py-10 hairline"
      aria-hidden
    >
      <div ref={row1} className="whitespace-nowrap" style={{ willChange: "transform" }}>
        {row.map((w, i) => (
          <span key={i} className="display mx-4 inline-block text-6xl text-hueso/90 md:text-7xl">
            {w}
            <span className="mx-4 text-brasa">·</span>
          </span>
        ))}
      </div>
      <div ref={row2} className="mt-2 whitespace-nowrap" style={{ willChange: "transform" }}>
        {row.map((w, i) => (
          <span
            key={i}
            className="display mx-4 inline-block text-6xl md:text-7xl"
            style={{ WebkitTextStroke: "1px rgba(237,232,220,0.35)", color: "transparent" }}
          >
            {w}
            <span className="mx-4">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
