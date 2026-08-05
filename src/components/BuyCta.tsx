"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { payLink, site } from "@/lib/site";

// Replaces the old WhatsAppCta (Pivot 2026-08-05). motion-prompts #10 (pill CTA
// + trailing icon circle) + #6 (magnet hover, strength 3, gated to hover-
// capable pointers) reused from the prior WhatsAppCta. On click: open a small
// modal (motion-prompts #2-style pop) listing site.paymentLinks entries as
// clickable <a target="_blank"> rows. Empty url = dimmed "Pendiente" row, never
// a fake working link. NO fake Wompi URLs anywhere.

export function BuyCta({
  label = "Comprar — COP 79.000",
  ghost = false,
}: {
  label?: string;
  ghost?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [canHover, setCanHover] = useState(false);
  const [open, setOpen] = useState(false);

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

  // Close on ESC + click-outside while open.
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open]);

  const links = site.paymentLinks;

  return (
    <>
      <button
        ref={ref}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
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
          {/* Right-arrow chip (kept tasteful — no payment glyph cliché) */}
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
            <path d="M8 5a1 1 0 0 1 1.7-.7l7 7a1 1 0 0 1 0 1.4l-7 7A1 1 0 0 1 8 19V5z" />
          </svg>
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fabc-overlay"
            role="dialog"
            aria-label="Pago con Wompi"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="fabc-modal">
              <header className="fabc-head">
                <span className="fabc-title">Pago seguro con Wompi</span>
                <button
                  type="button"
                  className="fabc-x"
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 1 0-1.4 1.4L10.6 12l-4.9 4.9a1 1 0 1 0 1.4 1.4L12 13.4l4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4z" />
                  </svg>
                </button>
              </header>

              <div className="fabc-body">
                <p className="fabc-lede">
                  Pago por link de Wompi (Nequi, tarjeta, PSE). Abre en una pestaña
                  nueva segura.
                </p>

                {links.length === 0 ? (
                  <ul className="fabc-list">
                    <li className="fabc-row is-pending">
                      <span className="fabc-row-label">
                        Pagar Hacha Táctica — COP 79.000
                      </span>
                      <span className="fabc-row-badge">Pendiente</span>
                    </li>
                  </ul>
                ) : (
                  <ul className="fabc-list">
                    {links.map((entry, i) =>
                      entry.url ? (
                        <li key={i}>
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fabc-row is-link"
                          >
                            <span className="fabc-row-label">{entry.label}</span>
                            <span className="fabc-row-cta">Pagar →</span>
                          </a>
                        </li>
                      ) : (
                        <li key={i} className="fabc-row is-pending">
                          <span className="fabc-row-label">{entry.label}</span>
                          <span className="fabc-row-badge">Pendiente</span>
                        </li>
                      ),
                    )}
                  </ul>
                )}

                <p className="fabc-note">
                  ¿Dudas antes de pagar? Escríbenos al chat (burbuja abajo a la
                  derecha) o a{" "}
                  <a href={`mailto:${site.contactEmail}`} className="fabc-mail">
                    {site.contactEmail}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <style jsx>{`
        .fabc-overlay {
          position: fixed;
          inset: 0;
          z-index: 70;
          display: grid;
          place-items: center;
          padding: 1rem;
          background: rgba(16, 20, 15, 0.6);
          animation: fabcFade 0.2s ease-out forwards;
        }
        @keyframes fabcFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .fabc-modal {
          width: min(28rem, 100%);
          background: #ede8dc; /* hueso */
          color: #191d17; /* tinta */
          border: 1px solid rgba(25, 29, 23, 0.12);
          border-radius: 0.75rem;
          box-shadow: 0 20px 50px rgba(16, 20, 15, 0.45);
          overflow: hidden;
          animation: fabcPop 0.28s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes fabcPop {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .fabc-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: #1a2118; /* musgo */
          color: #ede8dc;
        }
        .fabc-title {
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .fabc-x {
          display: grid;
          place-items: center;
          padding: 0.3rem;
          border: 0;
          border-radius: 9999px;
          background: transparent;
          color: #9aa394;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .fabc-x:hover { background: rgba(237, 232, 220, 0.1); }
        .fabc-x:focus-visible { outline: 2px solid #e8611c; outline-offset: 2px; }

        .fabc-body { padding: 1rem; }
        .fabc-lede {
          margin: 0 0 0.75rem;
          font-size: 0.85rem;
          color: rgba(25, 29, 23, 0.7);
        }
        .fabc-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .fabc-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.75rem 0.9rem;
          border-radius: 0.5rem;
          text-decoration: none;
        }
        .fabc-row.is-link {
          background: #1a2118;
          color: #ede8dc;
          transition: filter 0.2s ease;
        }
        .fabc-row.is-link:hover { filter: brightness(1.12); }
        .fabc-row.is-pending {
          background: rgba(25, 29, 23, 0.06);
          color: rgba(25, 29, 23, 0.5);
          cursor: default;
        }
        .fabc-row-label {
          font-size: 0.9rem;
          font-weight: 600;
        }
        .fabc-row-cta {
          font-size: 0.85rem;
          font-weight: 700;
        }
        .fabc-row-badge {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 0.2rem 0.5rem;
          border-radius: 9999px;
          background: rgba(232, 97, 28, 0.18);
          color: #c4551a;
        }
        .fabc-note {
          margin: 0.85rem 0 0;
          font-size: 0.78rem;
          color: rgba(25, 29, 23, 0.6);
        }
        .fabc-mail {
          color: #c4551a;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
          .fabc-overlay,
          .fabc-modal {
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}