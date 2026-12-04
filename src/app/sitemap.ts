import type { MetadataRoute } from "next";
import { images, type ImageKey } from "@/lib/images.generated";
import { site } from "@/lib/site";

type Route = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** Photographs that lead the page, listed for image search. */
  photos?: ImageKey[];
};

const routes: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", photos: ["suitCheck01", "nehru02", "champagne01"] },
  { path: "/collections", priority: 0.9, changeFrequency: "monthly", photos: ["suitsSteps", "suitGreyMaroon", "tuxedoBeaded"] },
  { path: "/collections/suits-blazers", priority: 0.9, changeFrequency: "monthly", photos: ["suitsStudio", "suitNavyStripe", "suitBlueCheck"] },
  { path: "/collections/wedding-indian-couture", priority: 0.9, changeFrequency: "monthly", photos: ["champagne01", "navy03", "groomsWide"] },
  { path: "/bespoke-experience", priority: 0.9, changeFrequency: "monthly", photos: ["ivoryDetail01"] },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
  { path: "/the-house", priority: 0.8, changeFrequency: "monthly", photos: ["emeraldCol01"] },
  { path: "/fabrics-craftsmanship", priority: 0.7, changeFrequency: "monthly", photos: ["checkDetail", "champagneDetail01"] },
  { path: "/journal", priority: 0.7, changeFrequency: "weekly", photos: ["blazerRouge01"] },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${site.url}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.photos ? { images: route.photos.map((key) => `${site.url}${images[key].src}`) } : {}),
  }));
}
