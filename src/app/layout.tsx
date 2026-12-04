import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageShell } from "@/components/layout/PageShell";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const defaultTitle = "Dudduel Co. | Bespoke Suits and Indian Couture in Chennai";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Dudduel Co.",
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "fashion",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Dudduel Co. bespoke tailoring, Chennai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/og.jpg"],
  },
  // Ownership codes for Google Search Console and Bing Webmaster Tools, set in the environment.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  // Where the atelier is, for local search.
  other: {
    "geo.region": "IN-TN",
    "geo.placename": site.address.city,
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#211A16",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint. Marks the document as animated so that elements
 * waiting to be revealed start hidden, and lifts that mark again if the
 * animation code has not arrived after six seconds.
 */
const motionGate = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.setAttribute('data-anim','');setTimeout(function(){if(!window.__ddReady)d.removeAttribute('data-anim')},6000)}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>
        <a href="#main" className="skip-link t-label">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">
          <PageShell>{children}</PageShell>
        </main>
        <Footer />
        <JsonLd data={siteSchema} />
      </body>
    </html>
  );
}
