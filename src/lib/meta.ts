import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Path of the image used in link previews. Defaults to the house image. */
  image?: { src: string; width: number; height: number };
};

/** Title, description, canonical link and social preview for one page. */
export function pageMeta({ title, description, path, image }: PageMeta): Metadata {
  const preview = image
    ? { url: image.src, width: image.width, height: image.height, alt: title }
    : { url: "/og.jpg", width: 1200, height: 630, alt: `${site.name} bespoke tailoring, Chennai` };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [preview.url],
    },
  };
}
