// ─── Single source of truth for every fact on the site ──────────────────────
// Product data comes from the Dropi listing (ID 916272) the Owner provided on
// 2026-07-19. Anything marked TODO is a REAL value the Owner must supply before
// launch — nothing here is invented.

export const site = {
  brand: "Filo Andino", // proposal — Owner may rename
  domain: "https://filoandino.example", // TODO(Owner): real domain before launch
  // TODO(Owner): real WhatsApp number in international format, digits only
  // (e.g. "573001234567"). Placeholder keeps the wa.me links visibly inert.
  whatsappNumber: "57XXXXXXXXXX",
  city: "Colombia",
};

export const product = {
  name: "Hacha Táctica 5-en-1",
  shortName: "Hacha Táctica",
  sku: "Ht",
  dropiId: 916272,
  priceCop: 79000, // precio sugerido del proveedor
  currency: "COP",
  functions: [
    {
      id: "hacha",
      label: "Hacha",
      copy: "Filo compacto para leña menuda, ramas y trabajo de campamento.",
    },
    {
      id: "martillo",
      label: "Martillo",
      copy: "Cabeza plana en el reverso para clavar estacas y armar el campamento.",
    },
    {
      id: "cuchillo",
      label: "Cuchillo",
      copy: "Hoja auxiliar guardada dentro del mango, lista cuando la necesitas.",
    },
    {
      id: "pedernal",
      label: "Pedernal",
      copy: "Ferrocerio para encender fuego con chispa, incluso con lluvia o viento.",
    },
    {
      id: "silbato",
      label: "Silbato",
      copy: "Señal de emergencia integrada en el kit — pita fuerte, pesa nada.",
    },
  ],
} as const;

export const formatCop = (value: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const orderMessage = `Hola, quiero pedir el ${product.name} (${formatCop(
  product.priceCop,
)}). ¿Me confirmas disponibilidad y envío?`;
