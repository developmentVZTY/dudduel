import Link from "next/link";
import { Timeline } from "@/components/bespoke/Timeline";
import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { bespokeIncludes, bespokeSteps, faqs } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "The Bespoke Experience, Step by Step",
  name: "The Bespoke Experience",
  description:
    "How a Dudduel Co. garment is made: consultation, fabric selection, over thirty measurements, a hand-drafted pattern, fittings and final craftsmanship.",
  path: "/bespoke-experience",
  preview: "bespoke-experience",
  keywords: [
    "bespoke suit process",
    "suit measurements",
    "suit fittings",
    "hand-drafted pattern",
    "home tailoring appointment Chennai",
  ],
};

export const metadata = pageMeta(page);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function BespokeExperiencePage() {
  return (
    <>
      <JsonLd data={pageSchema({ ...page, type: "WebPage" })} />
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-espresso text-ivory">
        <div className="wrap flex min-h-[72svh] flex-col items-center justify-end pb-14 pt-36 text-center lg:pb-20 lg:pt-44">
          <p className="t-note text-champagne" data-fade data-delay={0.7}>
            The Bespoke Experience
          </p>
          <Lines
            as="h1"
            className="t-title mt-5"
            lines={["Made for you.", "And only you."]}
            delay={0.2}
          />
          <p className="t-lead mt-9 max-w-[38ch] text-ivory/80" data-fade data-delay={0.9}>
            True bespoke is an intimate journey. From the first handshake to the final stitch, we
            craft not just a garment, but a relationship built on trust, precision and shared
            vision.
          </p>
          <Link href="/contact#appointment" className="btn btn-ivory mt-10" data-fade data-delay={1}>
            Book Your Consultation
          </Link>
        </div>

        <div className="grid grid-cols-3 items-end gap-2 px-2 lg:gap-4 lg:px-4">
          <Photo
            name="champagneDetail02"
            alt="Hands clasped over a champagne brocade sherwani beneath a coral and gold pendant"
            sizes="33vw"
            className="aspect-[4/5]"
            unveil
            delay={0.5}
          />
          <Photo
            name="ivoryDetail01"
            alt="Hands fastening the front of an ivory jacquard jacket, a jewelled brooch on the lapel"
            sizes="34vw"
            className="aspect-[3/4]"
            quality={85}
            preload
            unveil
            delay={0.35}
          />
          <Photo
            name="pearlDetail02"
            alt="An emerald and gold necklace resting on a white embroidered collar"
            sizes="33vw"
            className="aspect-[4/5]"
            unveil
            delay={0.65}
          />
        </div>
      </section>

      {/* ------------------------------------------------- The six stages */}
      <section className="sec" aria-labelledby="journey-title">
        <div className="wrap">
          <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10">
            <Lines
              as="h2"
              id="journey-title"
              className="t-h2 lg:col-span-6"
              lines={["Six stages, from", "first conversation", "to final stitch"]}
            />
            <p className="text-charcoal/80 lg:col-span-4 lg:col-start-9 lg:pt-4">
              Typically 3 days to 4 weeks from first consultation to final fitting, depending on
              fabric selection and customisations.
            </p>
          </div>

          <div className="mt-16 lg:mt-28">
            <Timeline steps={bespokeSteps} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------- What a commission includes */}
      <section className="sec bg-espresso text-ivory">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <Lines as="h2" className="t-h2" lines={["What every", "commission includes"]} />
            <p className="mt-8 max-w-sm text-ivory/70">
              The same service whether you commission one jacket or a wedding wardrobe.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {bespokeIncludes.map((item) => (
              <li
                key={item}
                className="border-t border-ivory/15 py-5 font-display text-[clamp(1.4rem,2vw,1.85rem)] leading-snug last:border-b"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ FAQ */}
      <section className="sec" aria-labelledby="faq-title">
        <div className="wrap grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          <h2 id="faq-title" className="t-h2 lg:col-span-4">
            Before you book
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((item) => (
              <details key={item.q} name="faq" className="group border-t border-espresso/15 last:border-b">
                <summary className="flex items-start justify-between gap-8 py-6">
                  <span className="font-display text-[clamp(1.35rem,1.9vw,1.75rem)] leading-snug">
                    {item.q}
                  </span>
                  <span
                    aria-hidden
                    className="faq-mark relative mt-2 block size-4 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-espresso after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:bg-espresso"
                  />
                </summary>
                <p className="measure pb-8 text-charcoal/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqSchema} />
      </section>

      <ConsultationBand
        image="nehru02"
        alt="A man in a pale blue brocade half-jacket seated before a marble staircase"
        position="50% 40%"
        lines={["Your pattern", "does not exist yet."]}
        text="It begins with a conversation. Book a private consultation at the atelier, at your home, or by video call."
      />
    </>
  );
}
