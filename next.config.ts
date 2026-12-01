import type { NextConfig } from "next";

/**
 * Exportação estática: o build gera HTML/CSS/JS puros na pasta `out/`,
 * que a Vercel (ou qualquer hospedagem estática) serve direto da CDN.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
