import type { Metadata } from "next";
import { MotionConfig } from "motion/react";
import { anton, barlow } from "@/lib/fonts";
import { formatCop, product, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: `${product.name} — ${formatCop(product.priceCop)} | ${site.brand}`,
  description:
    "Hacha, martillo, cuchillo, pedernal y silbato en una sola herramienta compacta para camping y ruta. Pedidos por WhatsApp, envíos en Colombia.",
  openGraph: {
    title: `${product.name} | ${site.brand}`,
    description:
      "5 herramientas en 1 para camping y ruta. Pídela por WhatsApp.",
    images: ["/media/og.jpg"],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${anton.variable} ${barlow.variable}`}>
      <body>
        {/* reducedMotion="user": motion disables movement for
            prefers-reduced-motion without changing the rendered DOM */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
