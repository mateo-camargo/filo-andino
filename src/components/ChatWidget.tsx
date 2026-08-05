"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { site } from "@/lib/site";

/**
 * Filo Andino Chat Widget — adapted from Enfoque Terra's ChatWidget.tsx
 * (T-20260715-01, sourced from AEV). Pivot 2026-08-05: NO WhatsApp. The
 * fallback channel is email (contacto@filoandino.com), surfaced when the bot
 * can't resolve. The n8n workflow `filo-andino-web-chat` is built by a
 * separate task (T-20260805-06); until it ships, POSTs 404 silently and the
 * widget falls back to the email suggestion.
 *
 * Brand tokens (read from globals.css @theme): noche bg, musgo surface,
 * hueso text, tinta text-on-light, brasa accent (≤10%), piedra muted.
 * Inline SVG icons (Send, MessageCircle, X) — no lucide-react dep here.
 */

const ENDPOINT = site.chatbot.endpoint;
const MAX_CHARS = 2000;
const BATCH_MS = 3000;
const TIMEOUT_MS = 60000;

const GREETING_ES = site.chatbot.greetingEs;
const GREETING_EN = site.chatbot.greetingEn;

type Msg = { role: "user" | "bot"; text: string };

function newSessionId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `fa-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/** Renders bare URLs as links; everything else stays plain text. */
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noreferrer noopener"
            className="fawc-link"
          >
            {part.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </a>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/* Inline SVG icons (kept local — lucide-react is not a dep in this app). */
function IconSend({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.139-18.404a.5.5 0 0 0-.622-.624L2.586 8.506a.5.5 0 0 0-.024.936l8.187 3.13 3.13 8.187z" />
      <path d="m21.854 2.146-9.581 9.581" />
    </svg>
  );
}

function IconMessageCircle({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
    </svg>
  );
}

function IconX({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function IconMail({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

const mailFallbackHref = `mailto:${site.contactEmail}?subject=${encodeURIComponent("Consulta desde filoandino.com")}`;

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "bot", text: GREETING_ES }]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leadCaptured, setLeadCaptured] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const sessionId = useRef<string>("");
  const queue = useRef<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (!sessionId.current) sessionId.current = newSessionId();

  /* Focus trap + ESC */
  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", onEsc);
    inputRef.current?.focus();
    return () => document.removeEventListener("keydown", onEsc);
  }, [isOpen]);

  /* Click-outside close */
  useEffect(() => {
    if (!isOpen) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (
        panelRef.current &&
        !panelRef.current.contains(t) &&
        !t.closest(".fawc-launcher")
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [isOpen]);

  useEffect(() => {
    threadRef.current?.scrollTo({
      top: threadRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending, error, leadCaptured]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const flush = useCallback(async () => {
    const batch = queue.current.join("\n");
    queue.current = [];
    if (!batch) return;

    setPending(true);
    setError(null);

    const ctrl = new AbortController();
    const kill = setTimeout(() => ctrl.abort(), TIMEOUT_MS);

    try {
      const body = {
        chatInput: batch.slice(0, MAX_CHARS),
        sessionId: sessionId.current,
        sourceUrl: typeof window !== "undefined" ? window.location.href : "",
      };

      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        if ([401, 403, 404].includes(res.status)) {
          throw new Error("unavailable");
        }
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      const output =
        typeof data?.output === "string" ? data.output.trim() : "";
      if (!output) throw new Error("empty reply");

      /* Lead-capture sentinel (parity with ET widget). Brain emits it only
         when the lead insert succeeds with all mandatory fields. */
      if (output.includes(":::lead-captured:::")) {
        setLeadCaptured(true);
      }

      const cleaned = output.replace(/:::lead-captured:::/g, "").trim();
      setMessages((m) => [...m, { role: "bot", text: cleaned }]);
    } catch (err: any) {
      if (err?.message === "unavailable") {
        /* Until the n8n workflow (T-20260805-06) is live the endpoint 404s.
           Suggest the email fallback so the visitor isn't stranded. */
        setError(
          `El asistente aún no está disponible. Escríbanos a ${site.contactEmail} y le respondemos directamente.`,
        );
      } else {
        setError(
          `Algo salió mal de mi lado. Si prefiere, escríbanos a ${site.contactEmail} y le respondemos directamente.`,
        );
      }
    } finally {
      clearTimeout(kill);
      setPending(false);
    }
  }, []);

  const send = useCallback(() => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setDraft("");
    setLeadCaptured(false);
    setError(null);
    queue.current.push(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, BATCH_MS);
  }, [draft, flush]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const openChat = () => {
    setIsOpen(true);
    setError(null);
    setLeadCaptured(false);
  };

  return (
    <div className="fawc-root">
      {isOpen && (
        <div
          ref={panelRef}
          className="fawc-panel"
          role="dialog"
          aria-label="Chat con Filo Andino"
        >
          <header className="fawc-head">
            <span className="fawc-head-left">
              <i className="fawc-dot" />
              <span className="fawc-title">Asistente Filo Andino</span>
            </span>
            <button
              className="fawc-x"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar chat"
            >
              <IconX size={16} />
            </button>
          </header>

          <div
            className="fawc-thread"
            ref={threadRef}
            role="log"
            aria-live="polite"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`fawc-bubble ${
                  m.role === "user" ? "is-user" : "is-bot"
                }`}
              >
                {m.role === "bot" ? <Linkify text={m.text} /> : m.text}
              </div>
            ))}

            {pending && (
              <div className="fawc-bubble is-bot fawc-typing" aria-label="Escribiendo">
                <span>escribiendo</span>
                <i /><i /><i />
              </div>
            )}

            {error && (
              <div className="fawc-bubble is-error">
                <Linkify text={error} />
              </div>
            )}

            {leadCaptured && (
              <div className="fawc-bubble is-confirm">
                <p className="fawc-confirm-text">
                  ¡Listo! Te contactamos pronto por email.
                </p>
                <a
                  href={mailFallbackHref}
                  className="fawc-wa-btn"
                >
                  <IconMail size={14} />
                  Escribir a {site.contactEmail}
                </a>
              </div>
            )}
          </div>

          <div className="fawc-composer">
            <div className="fawc-row">
              <textarea
                ref={inputRef}
                className="fawc-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value.slice(0, MAX_CHARS))}
                onKeyDown={onKeyDown}
                rows={1}
                aria-label="Mensaje"
                placeholder="Escriba su consulta…"
              />
              <button
                className="fawc-send"
                onClick={send}
                disabled={!draft.trim() || pending}
                aria-label="Enviar mensaje"
              >
                <IconSend size={16} />
              </button>
            </div>
            <p className="fawc-foot">
              Asistente automatizado — puede cometer errores.{" "}
              {draft.length}/{MAX_CHARS}
            </p>
          </div>

          <a
            href={mailFallbackHref}
            className="fawc-panel-mail"
          >
            <IconMail size={14} />
            Contacto: {site.contactEmail}
          </a>
        </div>
      )}

      <button
        className="fawc-launcher"
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat con Filo Andino"}
        aria-expanded={isOpen}
      >
        <span className="fawc-bevel" />
        <span className="fawc-ping" />
        <span className="fawc-icon">
          {isOpen ? <IconX size={24} /> : <IconMessageCircle size={24} />}
        </span>
      </button>

      <style jsx>{`
        .fawc-root {
          position: fixed;
          right: 1rem;
          bottom: 1rem;
          z-index: 60;
          font-family: var(--font-body, system-ui, sans-serif);
        }

        .fawc-panel {
          position: absolute;
          right: 0;
          bottom: 4.25rem;
          display: flex;
          flex-direction: column;
          width: min(22rem, calc(100vw - 2rem));
          max-height: calc(100vh - 7rem);
          overflow: hidden;
          border: 1px solid rgba(237, 232, 220, 0.14);
          border-radius: 0.75rem;
          /* Filo Andino tokens: noche bg, hueso text — light chat surface on a dark site. */
          background: #ede8dc;
          box-shadow: 0 20px 50px rgba(16, 20, 15, 0.55);
          animation: fawcPop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          transform-origin: bottom right;
        }
        @keyframes fawcPop {
          from {
            opacity: 0;
            transform: scale(0.85) translateY(16px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .fawc-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex: 0 0 auto;
          padding: 0.625rem 0.875rem;
          border-bottom: 1px solid rgba(25, 29, 23, 0.08);
          /* musgo surface for the header */
          background: #1a2118;
        }
        .fawc-head-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .fawc-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: #e8611c; /* brasa */
          animation: fawcBlink 2.4s ease-in-out infinite;
        }
        @keyframes fawcBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
        .fawc-title {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #ede8dc; /* hueso */
        }
        .fawc-x {
          display: grid;
          place-items: center;
          padding: 0.35rem;
          border: 0;
          border-radius: 9999px;
          background: transparent;
          cursor: pointer;
          color: #9aa394; /* piedra */
          transition: background 0.2s ease;
        }
        .fawc-x:hover {
          background: rgba(237, 232, 220, 0.08);
        }
        .fawc-x:focus-visible {
          outline: 2px solid #e8611c;
          outline-offset: 2px;
        }

        .fawc-thread {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.5rem;
          flex: 1 1 auto;
          min-height: 5rem;
          overflow-y: auto;
          padding: 0.75rem;
          scrollbar-width: thin;
          scrollbar-color: rgba(25, 29, 23, 0.2) transparent;
        }

        .fawc-bubble {
          max-width: 88%;
          padding: 0.5rem 0.75rem;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          line-height: 1.55;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .fawc-bubble.is-bot {
          align-self: flex-start;
          border-bottom-left-radius: 0.25rem;
          background: rgba(25, 29, 23, 0.06);
          color: #191d17; /* tinta */
        }
        .fawc-bubble.is-user {
          align-self: flex-end;
          border-bottom-right-radius: 0.25rem;
          /* musgo bubble for the user, hueso text */
          background: #1a2118;
          color: #ede8dc;
          font-weight: 500;
        }
        .fawc-bubble.is-error {
          align-self: flex-start;
          border-bottom-left-radius: 0.25rem;
          background: rgba(232, 97, 28, 0.12);
          color: #191d17;
        }
        .fawc-bubble.is-confirm {
          align-self: flex-start;
          border-bottom-left-radius: 0.25rem;
          background: rgba(232, 97, 28, 0.14);
          color: #191d17;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .fawc-link {
          color: #c4551a; /* darker brasa for legibility on light bg */
          text-decoration: underline;
          text-underline-offset: 2px;
          word-break: break-all;
        }
        .fawc-confirm-text {
          font-weight: 600;
          margin: 0;
        }
        .fawc-wa-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          align-self: flex-start;
          padding: 0.375rem 0.625rem;
          border-radius: 0.375rem;
          background: #e8611c;
          color: #191d17;
          font-size: 0.75rem;
          font-weight: 600;
          text-decoration: none;
          transition: filter 0.2s ease;
        }
        .fawc-wa-btn:hover {
          filter: brightness(1.08);
        }

        .fawc-typing {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 0.5rem 0.75rem;
          font-size: 0.75rem;
          color: #6b6253;
        }
        .fawc-typing i {
          width: 5px;
          height: 5px;
          border-radius: 9999px;
          background: #6b6253;
          animation: fawcTyping 1.2s ease-in-out infinite;
        }
        .fawc-typing i:nth-child(2) { animation-delay: 0.15s; }
        .fawc-typing i:nth-child(3) { animation-delay: 0.3s; }
        @keyframes fawcTyping {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.35; }
          30% { transform: translateY(-3px); opacity: 1; }
        }

        .fawc-composer {
          flex: 0 0 auto;
          padding: 0.5rem;
          border-top: 1px solid rgba(25, 29, 23, 0.08);
          background: #ede8dc;
        }
        .fawc-row {
          display: flex;
          align-items: flex-end;
          gap: 0.5rem;
        }
        .fawc-input {
          flex: 1 1 auto;
          min-height: 2.25rem;
          max-height: 5.5rem;
          padding: 0.4rem;
          border: 0;
          outline: none;
          resize: none;
          background: transparent;
          font: inherit;
          font-size: 0.875rem;
          color: #191d17;
        }
        .fawc-input::placeholder { color: #6b6253; }
        .fawc-input:focus-visible { outline: none; }
        .fawc-send {
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          width: 2.1rem;
          height: 2.1rem;
          border: 0;
          border-radius: 0.6rem;
          background: #e8611c;
          color: #191d17;
          cursor: pointer;
          transition: transform 0.25s ease;
        }
        .fawc-send:hover:not(:disabled) {
          transform: scale(1.08) rotate(-3deg);
        }
        .fawc-send:disabled {
          opacity: 0.4;
          cursor: default;
        }
        .fawc-send:focus-visible {
          outline: 2px solid #191d17;
          outline-offset: 2px;
        }
        .fawc-foot {
          margin: 0.4rem 0 0;
          padding: 0 0.4rem;
          font-size: 0.65rem;
          color: #6b6253;
        }

        .fawc-panel-mail {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.5rem;
          border-top: 1px solid rgba(25, 29, 23, 0.08);
          background: #1a2118;
          color: #ede8dc;
          font-size: 0.75rem;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .fawc-panel-mail:hover {
          background: #10140f;
        }

        .fawc-launcher {
          position: relative;
          display: grid;
          place-items: center;
          width: 3.25rem;
          height: 3.25rem;
          border-radius: 9999px;
          border: 1.5px solid rgba(237, 232, 220, 0.15);
          /* brasa gradient launcher */
          background: linear-gradient(
            135deg,
            #f07a38 0%,
            #e8611c 60%,
            #c4551a 100%
          );
          box-shadow: 0 0 18px rgba(232, 97, 28, 0.45),
            0 0 34px rgba(232, 97, 28, 0.25),
            0 0 50px rgba(196, 85, 26, 0.15);
          cursor: pointer;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
          color: #191d17;
        }
        .fawc-launcher:hover {
          transform: scale(1.08) rotate(3deg);
          box-shadow: 0 0 26px rgba(232, 97, 28, 0.75),
            0 0 44px rgba(232, 97, 28, 0.5),
            0 0 60px rgba(196, 85, 26, 0.35);
        }
        .fawc-launcher:focus-visible {
          outline: 3px solid #e8611c;
          outline-offset: 3px;
        }
        .fawc-bevel {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          pointer-events: none;
          background: linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.25),
            transparent
          );
          opacity: 0.4;
        }
        .fawc-ping {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          pointer-events: none;
          background: rgba(232, 97, 28, 0.7);
          animation: fawcPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes fawcPing {
          0% { transform: scale(1); opacity: 0.4; }
          75%, 100% { transform: scale(1.6); opacity: 0; }
        }
        .fawc-icon {
          position: relative;
          z-index: 1;
          display: grid;
          color: #191d17;
        }

        @media (max-width: 640px) {
          .fawc-panel {
            width: calc(100vw - 2rem);
            max-height: calc(100vh - 6rem);
            right: -0.5rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .fawc-panel,
          .fawc-ping,
          .fawc-dot,
          .fawc-typing i {
            animation: none !important;
          }
          .fawc-ping { opacity: 0; }
          .fawc-launcher,
          .fawc-send,
          .fawc-wa-btn {
            transition: none;
          }
          .fawc-launcher:hover,
          .fawc-send:hover:not(:disabled) {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
};

export default ChatWidget;