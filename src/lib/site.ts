// ─── Single source of truth for every fact on the site ──────────────────────
// Product data per the Owner-supplied spec (2026-08-05, specs.png) — supersedes
// the older Dropi 916272 listing facts. The Dropi supplier ID + COP price stay
// (those are still the supplier truth). Anything marked TODO is a REAL value
// the Owner must supply before launch — nothing here is invented.
//
// Pivot 2026-08-05: order flow moved OFF WhatsApp to chatbot (n8n widget) +
// email (contacto@filoandino.com) + Wompi payment links. There is NO WhatsApp
// number, NO wa.me link anywhere on this site. See AI_RULES.md "Pivot 2026-08-05".

export const site = {
  brand: "Filo Andino",
  domain: "https://filoandino.com", // Owner purchased at CF Registrar 2026-08-05
  city: "Colombia",
  // Chat widget (n8n webhook). The corresponding workflow `filo-andino-web-chat`
  // is built by Automation Engineer task T-20260805-06 — until it ships, POSTs
  // to this endpoint 404 silently. The widget renders and greets regardless.
  chatbot: {
    endpoint: "https://n8n.aeverion.com/webhook/filo-andino-web-chat",
    greetingEs:
      "Hola — soy el asistente de Filo Andino. Cuénteme qué necesita y le oriento.",
    greetingEn:
      "Hi — I'm Filo Andino's assistant. Tell me what you need and I'll guide you.",
  },
  // Fallback contact channel surfaced by the chatbot when it can't resolve.
  contactEmail: "contacto@filoandino.com",
  // Wompi payment links (Owner generates in the Wompi dashboard and pastes the
  // real URLs here). For this deploy the array ships EMPTY — the BuyCta UI
  // shows a "Pagar — link pendiente" placeholder row so the button never
  // pretends to be a working checkout. Owner adds entries with real URLs and
  // commits to re-deploy; one entry per price/variant.
  // Example shape: { label: "Pagar Hacha Táctica — COP 79.000", url: "https://..." }
  paymentLinks: [
    // TODO(Owner): paste real Wompi payment-link URLs here, e.g.
    // { label: "Pagar Hacha Táctica — COP 79.000", url: "https://checkout.wompi.co/l/<slug>" },
  ] as { label: string; url: string }[],
};

export const product = {
  name: "Hacha Táctica", // dropped the "5-en-1" suffix — new spec lists 7 functions
  shortName: "Hacha Táctica",
  sku: "Ht",
  dropiId: 916272,
  priceCop: 79000, // precio sugerido del proveedor (Dropi)
  currency: "COP",
  dimensionsCm: { length: 35, width: 14 }, // largo × ancho (Owner-supplied 2026-08-05)
  color: "Negro en su totalidad", // matte black (Owner-supplied 2026-08-05)
  materials: {
    blade: "Aleación de acero forjado con acabado en bronce",
    handle: "Caucho de alta resistencia",
  },
  // 7-en-1 per specs.png (Owner-supplied 2026-08-05) — supersedes the older
  // 5-function list. Copy in Filo Andino's terse Spanish, ash-camp tone.
  functions: [
    {
      id: "hacha",
      label: "Hacha de Alta resistencia",
      copy: "Filo compacto de acero forjado para leña menuda, ramas y trabajo de campamento.",
    },
    {
      id: "pedernal",
      label: "Pedernal para encender fuego",
      copy: "Varilla de ferrocerio que arranca chispa con lluvia, viento o frío — sin encendedores que fallan mojados.",
    },
    {
      id: "silbato",
      label: "Silbato de emergencia",
      copy: "Señal aguda integrada en el cuerpo del kit. Pita fuerte, no pesa, siempre a mano.",
    },
    {
      id: "cuchillo",
      label: "Cuchillo de alta precisión",
      copy: "Hoja auxiliar guardada dentro del mango, lista para cortar cuerda, abrir paquetes o tallar yesca.",
    },
    {
      id: "estuche",
      label: "Estuche de seguridad",
      copy: "Funda que cubre el filo y el cuchillo cuando no los usas — lleva el kit en la mochila sin riesgo.",
    },
    {
      id: "cortador",
      label: "Cortador de cuerdas",
      copy: "Ranura afilada en la cabeza para cortar cuerda o cinta en un solo paso, sin sacar el cuchillo.",
    },
    {
      id: "cabeza",
      label: "Cabeza para prillar",
      copy: "Cara plana en el reverso del hacha para prillar leña menuda, clavar estacas y armar el campamento.",
    },
  ],
} as const;

export const formatCop = (value: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);

// Helper for the email fallback (mailto link with a pre-filled subject/body).
export const mailLink = (
  subject: string,
  body?: string,
) => {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${site.contactEmail}?${params.toString()}`;
};

// Helper to resolve a Wompi payment link by label match. Returns the first
// paymentLinks entry whose url is non-empty (real), or null if none is ready.
// Used by BuyCta to decide between a working checkout link and the
// "Pendiente" placeholder state.
export const payLink = (label?: string) => {
  for (const entry of site.paymentLinks) {
    if (!entry.url) continue;
    if (label && entry.label !== label) continue;
    return entry;
  }
  return null;
};