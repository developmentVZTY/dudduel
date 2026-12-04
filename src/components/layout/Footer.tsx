import Image from "next/image";
import Link from "next/link";
import { collectionNav, mainNav, mapsLink, site, whatsappLink } from "@/lib/site";
import { brand } from "@/lib/brand.generated";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="wrap">
        {/* Brand and newsletter */}
        <div className="grid gap-14 border-b border-ivory/12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-5">
            <Image
              src={brand.logoLight.src}
              alt="Dudduel Co. Bespoke Tailoring"
              width={brand.logoLight.width}
              height={brand.logoLight.height}
              className="h-36 w-auto lg:h-40"
            />
            <p className="t-lead mt-8 max-w-[26ch] text-ivory/85">
              Crafting distinction. Where timeless elegance meets contemporary power.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="t-h3">Letters from the atelier</h2>
            <p className="mt-3 max-w-md text-ivory/65">
              New work, new cloth and the occasional invitation. Sent rarely.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Directory */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-12 lg:py-20">
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="t-label text-champagne">Navigate</h2>
            <ul className="mt-6 space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/80 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Collections" className="lg:col-span-3">
            <h2 className="t-label text-champagne">Collections</h2>
            <ul className="mt-6 space-y-2.5">
              {collectionNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/80 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1 lg:col-span-4">
            <h2 className="t-label text-champagne">The Atelier</h2>
            <address className="mt-6 not-italic text-ivory/80">
              {site.address.street}
              <br />
              {site.address.landmark}
              <br />
              {site.address.city} {site.address.postalCode}, {site.address.country}
            </address>
            <p className="mt-4 text-ivory/80">
              {site.hours.days}
              <br />
              {site.hours.time}
            </p>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-6 text-ivory"
            >
              Get directions
            </a>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h2 className="t-label text-champagne">Contact</h2>
            <ul className="mt-6 space-y-2.5 text-ivory/80">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-ivory">
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  WhatsApp the atelier
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ivory">
                  {site.email}
                </a>
              </li>
            </ul>
            <ul className="mt-8 flex gap-8">
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-ivory"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-ivory"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-4 border-t border-ivory/12 py-8 text-[0.8125rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} All rights reserved.
          </p>
          <ul className="flex gap-8">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-ivory">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-ivory">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Credit */}
        <p className="border-t border-ivory/12 py-6 text-center text-[0.8125rem] text-ivory/55">
          Designed, developed &amp; managed by{" "}
          <a
            href="https://go.velozityglobal.com/dudduelco"
            target="_blank"
            rel="noopener"
            className="link-text whitespace-nowrap text-ivory/80 transition-colors hover:text-ivory"
          >
            Velozity Global Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}
