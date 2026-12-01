import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Moto Lab",
    short_name: "Moto Lab",
    description: "Ficha técnica, comparador e quiz de motos.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0c0f",
    theme_color: "#ff5a1f",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
