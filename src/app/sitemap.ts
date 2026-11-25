import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  { path: "/", priority: 1 },
  { path: "/the-house", priority: 0.8 },
  { path: "/collections", priority: 0.9 },
  { path: "/collections/suits-blazers", priority: 0.9 },
  { path: "/collections/wedding-indian-couture", priority: 0.9 },
  { path: "/bespoke-experience", priority: 0.9 },
  { path: "/fabrics-craftsmanship", priority: 0.7 },
  { path: "/journal", priority: 0.7 },
  { path: "/contact", priority: 0.9 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route.path === "/" ? "" : route.path}`,
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
