"use client";

import { useEffect, useRef, useState } from "react";
import { orderMessage, waLink } from "@/lib/site";

// motion-prompts #10 (pill CTA + trailing icon circle) + #6 (magnet hover,
// strength 3, gated to hover-capable pointers only).
export function WhatsAppCta({
  label = "Pedir por WhatsApp",
  ghost = false,
}: {
  label?: string;
  ghost?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setCanHover(mq.matches && !reduced.matches);
  }, []);

  useEffect(() => {
    if (!canHover || !ref.current) return;
    const el = ref.current;
    const strength = 3;
    const pad = 80;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const inside =
        e.clientX > r.left - pad &&
        e.clientX < r.right + pad &&
        e.clientY > r.top - pad &&
        e.clientY < r.bottom + pad;
      el.style.transition = inside ? "transform 0.3s ease-out" : "transform 0.6s ease-in-out";
      el.style.transform = inside
        ? `translate3d(${(e.clientX - cx) / strength}px, ${(e.clientY - cy) / strength}px, 0)`
        : "translate3d(0,0,0)";
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [canHover]);

  return (
    <a
      ref={ref}
      href={waLink(orderMessage)}
      target="_blank"
      rel="noopener noreferrer"
      style={{ willChange: canHover ? "transform" : undefined }}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 font-body text-base font-semibold transition-[gap] hover:gap-3 ${
        ghost
          ? "border-2 border-hueso/40 text-hueso hover:bg-hueso/10"
          : "bg-brasa text-noche hover:bg-brasa-vivo"
      }`}
    >
      {label}
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform group-hover:scale-110 ${
          ghost ? "bg-hueso/15" : "bg-noche/15"
        }`}
        aria-hidden
      >
        {/* WhatsApp glyph (inline SVG, no icon-font) */}
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z" />
        </svg>
      </span>
    </a>
  );
}
