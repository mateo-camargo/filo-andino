import type { NextConfig } from "next";

// Tier-1 store = pure static export (Build-Guidelines §1: SSG assets, no server runtime).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
