import { Suspense } from "react";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";
import { mapsEmbed, mapsLink, site, whatsappLink } from "@/lib/site";

const page = {
  title: "Contact & Appointments in T. Nagar, Chennai",
  name: "Contact",
  description:
    "Book a private consultation with Dudduel Co., T. Nagar, Chennai. Call or WhatsApp +91 81900 03336. Open daily, 11:00 AM to 9:00 PM.",
  path: "/contact",
  keywords: [
    "book a tailoring appointment Chennai",
    "tailor near GRT Grand T. Nagar",
    "Dudduel Co. phone number",
    "Dudduel Co. address",
  ],
};

export const metadata = pageMeta(page);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageSchema({ ...page, type: "ContactPage" })} />
      {/* ---------------------------------------------------------- Hero */}
      <section className="pt-32 lg:pt-44">
        <div className="wrap">
          <Lines
            as="h1"
            className="t-title"
            lines={["Let’s create", "something", "personal."]}
            delay={0.15}
          />
        </div>
      </section>

      {/* ------------------------------------------- Details and the form */}
      <section className="pb-[clamp(5rem,11.5vw,11.5rem)] pt-[clamp(3.5rem,7vw,7rem)]">
        <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4" data-fade data-delay={0.8}>
            <p className="t-lead max-w-[26ch]">
              Visit the atelier, call, or send a message. Appointments are also available at your
              home and by video call.
            </p>

            <dl className="mt-10">
              <div className="border-t border-espresso/15 py-6">
                <dt className="t-label text-walnut">The Atelier</dt>
                <dd className="mt-2">
                  <address className="font-display text-[1.35rem] not-italic leading-snug">
                    {site.address.street}
                    <br />
                    {site.address.landmark}
                    <br />
                    {site.address.city} {site.address.postalCode}
                  </address>
                  <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="link-line mt-4">
                    Get directions
                  </a>
                </dd>
              </div>
              <div className="border-t border-espresso/15 py-6">
                <dt className="t-label text-walnut">Telephone</dt>
                <dd className="mt-2">
                  <a href={site.phoneHref} className="font-display text-[1.35rem] leading-snug hover:text-walnut">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="border-t border-espresso/15 py-6">
                <dt className="t-label text-walnut">WhatsApp</dt>
                <dd className="mt-2">
                  <a
                    href={whatsappLink(
                      "Hello Dudduel Co., I would like to enquire about your bespoke tailoring services.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-[1.35rem] leading-snug hover:text-walnut"
                  >
                    {site.phone}
                  </a>
                  <p className="mt-1 text-[0.8125rem] text-charcoal/70">Opens a chat with the atelier.</p>
                </dd>
              </div>
              <div className="border-t border-espresso/15 py-6">
                <dt className="t-label text-walnut">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Enquiry for Dudduel Co.")}`}
                    className="font-display text-[1.35rem] leading-snug hover:text-walnut"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="border-y border-espresso/15 py-6">
                <dt className="t-label text-walnut">Hours</dt>
                <dd className="mt-2 font-display text-[1.35rem] leading-snug">
                  {site.hours.days}
                  <br />
                  {site.hours.time}
                </dd>
              </div>
            </dl>

            <ul className="mt-8 flex gap-8">
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-line">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="link-line">
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div id="appointment" className="scroll-mt-28 lg:col-span-7 lg:col-start-6">
            <div className="bg-white px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <h2 className="t-h2">Request an appointment</h2>
              <p className="mt-4 max-w-md text-charcoal/80">
                Tell us a little about what you have in mind. We will confirm a time with you
                directly.
              </p>
              <div className="mt-10">
                <Suspense fallback={<p className="t-note text-walnut">Loading the form.</p>}>
                  <ConsultationForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Map */}
      <section aria-labelledby="map-title" className="bg-espresso text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-12 px-(--gutter) py-16 lg:col-span-4 lg:py-20">
            <div>
              <h2 id="map-title" className="t-h2">
                Find the atelier
              </h2>
              <p className="mt-6 max-w-xs text-ivory/75">
                On Sir Thyagaraya Road in T. Nagar, directly opposite the GRT Grand Hotel.
              </p>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-ivory mt-9">
                Open in Google Maps
              </a>
            </div>
            <Photo
              name="pearl03"
              alt="A groom in a white embroidered sherwani and ivory safa, looking to one side"
              sizes="(min-width: 1024px) 26vw, 60vw"
              className="hidden aspect-[4/3] lg:block"
              position="50% 30%"
            />
          </div>
          <div className="relative h-[28rem] lg:col-span-8 lg:h-auto lg:min-h-[40rem]">
            <iframe
              src={mapsEmbed}
              title="Map showing Dudduel Co. on Sir Thyagaraya Road, T. Nagar, Chennai"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0 [filter:grayscale(1)_sepia(0.22)_contrast(0.94)]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
