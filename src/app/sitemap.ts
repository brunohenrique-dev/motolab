import type { MetadataRoute } from "next";
import { motorcycles } from "@/data";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/motos", "/ranking", "/comparar", "/quiz", "/curiosidades", "/sobre", "/creditos"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}/`, changeFrequency: "weekly" as const, priority: p ? 0.8 : 1 })),
    ...motorcycles.map((m) => ({ url: `${SITE.url}/motos/${m.slug}/`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
