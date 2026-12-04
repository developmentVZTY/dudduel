import { previewImage } from "./meta";
import { mapsLink, site } from "./site";

/**
 * Structured data (schema.org) that tells search engines what the business is
 * and how the pages relate to one another. Every fact here is read from
 * site.ts, so it cannot drift from what the pages print.
 */

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

export const ATELIER_ID = `${site.url}/#atelier`;
export const WEBSITE_ID = `${site.url}/#website`;

/** The atelier as a local business, and the website it publishes. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": ATELIER_ID,
      name: site.name,
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      image: [`${site.url}/og.jpg`],
      logo: { "@type": "ImageObject", url: `${site.url}/brand/Logo.png` },
      telephone: site.phone,
      email: site.email,
      founder: { "@type": "Person", name: site.founder },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${site.address.street}, ${site.address.landmark}`,
        addressLocality: site.address.city,
        addressRegion: "TN",
        postalCode: site.address.postalCode,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.geo.latitude,
        longitude: site.geo.longitude,
      },
      hasMap: mapsLink,
      areaServed: { "@type": "City", name: site.address.city },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "customer service",
        areaServed: "IN",
      },
      sameAs: [site.instagram, site.facebook],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": ATELIER_ID },
    },
  ],
};

type Crumb = { name: string; path: string };

type PageSchema = {
  /** schema.org page type. */
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ImageGallery";
  title: string;
  /** Short name used in the breadcrumb. Defaults to the title. */
  name?: string;
  description: string;
  path: string;
  /** Name of the page's link preview, as given to pageMeta. */
  preview?: string;
  keywords?: string[];
  /** Pages between Home and this one, in order. */
  parents?: Crumb[];
  /** Entries listed on the page, for collection pages. */
  items?: Array<{ name: string; description?: string; path: string }>;
};

/** One page, where it sits in the site, and what it lists. */
export function pageSchema({
  type = "WebPage",
  title,
  name = title,
  description,
  path,
  preview,
  keywords,
  parents = [],
  items,
}: PageSchema) {
  const url = abs(path);
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...parents, { name, path }];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: `${title} | ${site.name}`,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ATELIER_ID },
        ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
        primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${previewImage(preview)}` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(items
          ? {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: items.map((item, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: item.name,
                  ...(item.description ? { description: item.description } : {}),
                  url: `${site.url}${item.path}`,
                })),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: trail.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: abs(crumb.path),
        })),
      },
    ],
  };
}
