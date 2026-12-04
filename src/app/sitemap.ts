import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { INDUSTRIES, STORIES } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products/",
    ...PRODUCTS.map((p) => `/products/${p.slug}/`),
    "/markets-solutions/",
    ...INDUSTRIES.map((m) => `/markets-solutions/${m.slug}/`),
    ...STORIES.map((s) => `/markets-solutions/${s.industry}/${s.slug}/`),
    "/services-systems/",
    "/bim/",
    "/resources/",
    "/about/",
    "/contact-us/",
    "/privacy/",
    "/terms/",
    "/cookies/",
  ];
  return paths.map((p) => ({ url: abs(p), changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 3 ? 0.7 : 0.8 }));
}
