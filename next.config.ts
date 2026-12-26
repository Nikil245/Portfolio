import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  output: process.env.PORTFOLIO_SERVER === "true" ? undefined : "export",
  images: {
    qualities: [75, 85, 90],
    unoptimized: true,
  },
};

export default config;
