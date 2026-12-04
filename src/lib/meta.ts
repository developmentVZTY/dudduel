import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = {
  /** Full title for the browser tab and search results. */
  title: string;
  /** Short name used in breadcrumbs. Defaults to the title. */
  name?: string;
  description: string;
  path: string;
  /**
   * Name of this page's link preview in public/og (written by `npm run brand`).
   * Pages without one use the house preview, public/og.jpg.
   */
  preview?: string;
  /** Search phrases specific to this page, added to the site-wide ones. */
  keywords?: string[];
};

/** Link preview image for a page: 1200 x 630, the size every network accepts. */
export function previewImage(preview?: string) {
  return preview ? `/og/${preview}.jpg` : "/og.jpg";
}

/** Title, description, canonical link, keywords and social preview for one page. */
export function pageMeta({ title, description, path, preview, keywords }: PageMeta): Metadata {
  const image = {
    url: previewImage(preview),
    width: 1200,
    height: 630,
    alt: `${title} | ${site.name}`,
  };

  return {
    title,
    description,
    keywords: [...(keywords ?? []), ...site.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [image],
    },
  };
}
