import type { MetadataRoute } from "next";
import { product, site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand} — ${product.name}`,
    short_name: site.brand,
    start_url: "/",
    display: "browser",
    background_color: "#10140f",
    theme_color: "#10140f",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
