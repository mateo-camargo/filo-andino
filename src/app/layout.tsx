import type { Metadata } from "next";
import { MotionConfig } from "motion/react";
import { anton, barlow } from "@/lib/fonts";
import ChatWidget from "@/components/ChatWidget";
import { formatCop, product, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: `${product.name} — ${formatCop(product.priceCop)} | ${site.brand}`,
  description:
    "Hacha Táctica 7-en-1: hacha, pedernal, silbato, cuchillo, estuche, cortador de cuerdas y cabeza para prillar en una sola herramienta de acero forjado. Compra segura con Wompi, envíos en Colombia.",
  openGraph: {
    title: `${product.name} | ${site.brand}`,
    description:
      "7 funciones en 1 para camping y ruta. Compra segura con Wompi, chat y email.",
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
        <ChatWidget />
      </body>
    </html>
  );
}
