import { FaqCta } from "@/components/FaqCta";
import { Footer } from "@/components/Footer";
import { FunctionSelector } from "@/components/FunctionSelector";
import { Hero } from "@/components/Hero";
import { HowToOrder } from "@/components/HowToOrder";
import { PriceBand } from "@/components/PriceBand";
import { ProofStrip } from "@/components/ProofStrip";
import { TypeMarquee } from "@/components/TypeMarquee";
import { UseCaseRows } from "@/components/UseCaseRows";
import { product, site } from "@/lib/site";

// Product JSON-LD — ecommerce playbook §5 (price + availability real).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description:
    "Hacha, martillo, cuchillo, pedernal y silbato en una sola herramienta compacta para camping y ruta.",
  sku: product.sku,
  image: `${site.domain}/media/hero-hacha.jpg`,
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
