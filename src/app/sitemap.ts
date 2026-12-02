import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { MARKETS, PROJECTS } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products/",
    ...PRODUCTS.map((p) => `/products/${p.slug}/`),
    "/markets/",
    ...MARKETS.map((m) => `/markets/${m.slug}/`),
    "/projects/",
    ...PROJECTS.map((p) => `/projects/${p.slug}/`),
    "/service/",
    "/resources/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/cookies/",
  ];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 3 ? 0.7 : 0.8 }));
}
