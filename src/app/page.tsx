import { FaqCta } from "@/components/FaqCta";
import { Footer } from "@/components/Footer";
import { FunctionSelector } from "@/components/FunctionSelector";
import { Hero } from "@/components/Hero";
import { HowToOrder } from "@/components/HowToOrder";
import { ParramoUse } from "@/components/ParramoUse";
import { PriceBand } from "@/components/PriceBand";
import { ProofStrip } from "@/components/ProofStrip";
import { Specs } from "@/components/Specs";
import { TypeMarquee } from "@/components/TypeMarquee";
import { UseCaseRows } from "@/components/UseCaseRows";
import { product, site } from "@/lib/site";

// Product JSON-LD — ecommerce playbook §5 (price + availability real).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description:
    "Hacha Táctica 7-en-1: hacha, pedernal, silbato, cuchillo, estuche, cortador de cuerdas y cabeza para prillar en una sola herramienta de acero forjado. Compra segura con Wompi, envíos en Colombia.",
  sku: product.sku,
  image: `${site.domain}/media/hero-hacha.png`,
  brand: { "@type": "Brand", name: site.brand },
  offers: {
    "@type": "Offer",
    price: product.priceCop,
    priceCurrency: product.currency,
    availability: "https://schema.org/InStock",
    url: site.domain,
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <ParramoUse />
      <Specs />
      <ProofStrip />
      <FunctionSelector />
      <TypeMarquee />
      <UseCaseRows />
      <PriceBand />
      <HowToOrder />
      <FaqCta />
      <Footer />
    </main>
  );
}
