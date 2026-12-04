import Image from "next/image";
import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { brand } from "@/lib/brand.generated";
import { bespokeIncludes, craftPillars } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "The House: Our Story and Philosophy",
  name: "The House",
  description:
    "The philosophy of Dudduel Co.: tailoring for those who command respect without demanding attention. Eastern elegance, Western precision.",
  path: "/the-house",
  preview: "the-house",
  keywords: ["about Dudduel Co.", "tailoring atelier T. Nagar", "Sruthi Selvaraj"],
};

export const metadata = pageMeta(page);

const chapters = [
  {
    numeral: "I",
    title: "A singular vision",
    text: "The House began with one idea: to redefine tailoring for those who command respect without demanding attention. Not louder clothing. Better clothing.",
  },
  {
    numeral: "II",
    title: "An atelier in T. Nagar",
    text: "On Sir Thyagaraya Road, opposite the GRT Grand, the atelier is where every commission starts: a conversation, a tape measure, and over a thousand cloths to choose from.",
  },
  {
    numeral: "III",
    title: "One wardrobe, two traditions",
    text: "Suits, tuxedos and blazers are cut alongside sherwanis, bandhgalas and Indo-western pieces, so you can dress for the boardroom and for your wedding under one roof.",
  },
];

export default function TheHousePage() {
  return (
    <>
      <JsonLd data={pageSchema({ ...page, type: "AboutPage" })} />
      {/* ---------------------------------------------------------- Hero */}
      <section className="pb-[clamp(4rem,8vw,8rem)] pt-32 lg:pt-44">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-8 lg:pb-10">
            <p className="t-note text-walnut" data-fade data-delay={0.7}>
              The House of Dudduel
            </p>
            <Lines
              as="h1"
              className="t-title mt-5"
              lines={["The art", "of being", "distinct."]}
              delay={0.15}
            />
            <p className="t-lead mt-10 max-w-[31ch] lg:mt-14" data-fade data-delay={0.9}>
              Dudduel Co. was born from a singular vision: to redefine tailoring for those who
              command respect without demanding attention.
            </p>
          </div>
          <figure className="lg:col-span-4 lg:pt-6">
            <Photo
              name="emeraldCol01"
              alt="A lone figure in an emerald Indo-western ensemble standing between tall granite columns"
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="aspect-[2/3]"
              quality={85}
              preload
              unveil
              delay={0.3}
            />
            <figcaption className="t-note mt-4 text-walnut">
              Emerald Indo-western, among the columns
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ----------------------------------------------------- Philosophy */}
      <section className="pb-[clamp(5rem,11.5vw,11.5rem)]">
        <div className="wrap grid gap-y-10 border-t border-espresso/15 pt-12 lg:grid-cols-12 lg:gap-x-10 lg:pt-20">
          <Lines as="h2" className="t-h2 lg:col-span-6" lines={["Power is worn,", "never displayed."]} />
          <div className="space-y-5 text-charcoal/80 lg:col-span-5 lg:col-start-8">
            <p>
              We believe true luxury lies not in ostentation, but in the perfect harmony of cut,
              cloth and character.
            </p>
            <p>
              Each garment is a testament to centuries of tailoring tradition, reimagined through a
              contemporary lens. From the boardroom to the celebration, our pieces speak the
              language of quiet confidence.
            </p>
            <p>
              We make clothing that reflects one person at a time: your proportions, your occasion
              and the way you carry yourself.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- Full-width photography */}
      <section aria-label="Three looks from the House" className="grid grid-cols-3 gap-1 lg:gap-2">
        <Photo
          name="emeraldCol03"
          alt="A man in an emerald printed jacket framed by pale stone columns"
          sizes="34vw"
          className="aspect-[2/3]"
          parallax
        />
        <Photo
          name="champagne03"
          alt="A groom in a champagne sherwani on a curving marble staircase, seen past a wrought-iron rail"
          sizes="34vw"
          className="aspect-[2/3]"
          parallax
        />
        <Photo
          name="navy02"
          alt="A man in a navy bandhgala with embroidered cuffs standing on garden steps"
          sizes="34vw"
          className="aspect-[2/3]"
          parallax
        />
      </section>

      {/* -------------------------------------------------- Founder's note */}
      <section className="sec relative isolate overflow-hidden bg-walnut text-ivory">
        <Image
          src={brand.markIvory.src}
          alt=""
          width={brand.markIvory.width}
          height={brand.markIvory.height}
          className="absolute -right-10 top-1/2 -z-10 hidden h-[130%] w-auto -translate-y-1/2 opacity-[0.06] lg:block"
        />
        <div className="wrap grid gap-y-8 lg:grid-cols-12 lg:gap-x-10">
          <h2 className="t-note text-champagne lg:col-span-3">A note from our founder</h2>
          <figure className="lg:col-span-8">
            <blockquote className="font-display text-[clamp(1.6rem,3.1vw,2.9rem)] italic leading-[1.26]">
              “At Dudduel Co., we believe a suit is more than clothing—it is a statement of
              character, confidence, and craftsmanship. Every stitch, every fitting, and every
              fabric is chosen with care, so you can wear your story with pride. Thank you for
              trusting us to be part of your journey.”
            </blockquote>
            <figcaption className="mt-10 flex items-baseline gap-4">
              <span className="t-label">Sruthi Selvaraj</span>
              <span className="t-note text-champagne">Founder</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* --------------------------------------------------------- Journey */}
      <section className="sec">
        <div className="wrap">
          <Lines as="h2" className="t-h2" lines={["How the House", "took shape"]} />
          <ol className="mt-14 grid gap-x-10 gap-y-12 lg:mt-20 lg:grid-cols-3">
            {chapters.map((chapter) => (
              <li key={chapter.numeral} className="border-t border-espresso/15 pt-7">
                <span className="font-display text-2xl italic text-gold" aria-hidden>
                  {chapter.numeral}
                </span>
                <h3 className="t-h3 mt-5">{chapter.title}</h3>
                <p className="mt-4 max-w-md text-charcoal/80">{chapter.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------- East and West */}
      <section className="bg-espresso text-ivory">
        <div className="grid grid-cols-2">
          <Photo
            name="suitSofa"
            alt="A man in a taupe jacket and waistcoat with white trousers reclining across a cream modular sofa"
            sizes="50vw"
            className="aspect-[4/5]"
            unveil
          />
          <Photo
            name="suitTanStripe01"
            alt="A man in a tan pinstripe suit leaning against a stone ledge beside a flight of steps, seen in profile"
            sizes="50vw"
            className="aspect-[4/5]"
            position="50% 100%"
            unveil
            delay={0.12}
          />
        </div>
        <div className="wrap grid gap-y-8 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-12 lg:gap-x-10">
          <Lines
            as="h2"
            className="t-h2 lg:col-span-6"
            lines={["Eastern elegance.", "Western precision."]}
          />
          <p className="t-lead text-ivory/80 lg:col-span-5 lg:col-start-8">
            Our atelier bridges the two. Bespoke suits that define presence, and Indian wear that
            honours heritage while embracing the future.
          </p>
        </div>
      </section>

      {/* ------------------------------------- Craft philosophy and atelier */}
      <section className="sec">
        <div className="wrap grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <Photo
              name="roseDetail03"
              alt="Clasped hands against a rose sherwani dense with tonal embroidery"
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="aspect-[3/4]"
              unveil
            />
            <Photo
              name="ivoryDetail02"
              alt="An ivory jacquard jacket worn open over a white shirt, a jewelled brooch at the chest"
              sizes="(min-width: 1024px) 20vw, 66vw"
              className="ml-auto mt-4 aspect-square w-2/3 lg:mt-6"
              position="50% 60%"
              unveil
            />
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Lines
              as="h2"
              className="t-h2"
              lines={["Craftsmanship is not", "a marketing term."]}
            />
            <p className="t-lead mt-6 italic text-walnut">It is our religion.</p>
            <p className="measure mt-6 text-charcoal/80">
              Each garment passes through the hands of master artisans who have dedicated their
              lives to the pursuit of sartorial perfection.
            </p>

            <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {craftPillars.map((pillar) => (
                <div key={pillar.title} className="border-t border-espresso/15 py-6">
                  <dt className="font-display text-[1.55rem] leading-tight">{pillar.title}</dt>
                  <dd className="mt-2 text-charcoal/75">{pillar.text}</dd>
                </div>
              ))}
            </dl>

            <h3 className="t-h3 mt-14">In the atelier</h3>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {bespokeIncludes.map((item) => (
                <li
                  key={item}
                  className="border-t border-espresso/15 py-4 font-display text-[1.25rem] leading-snug"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ConsultationBand
        image="pearl02"
        alt="A groom in a white embroidered sherwani with an emerald necklace and ivory safa"
        position="50% 100%"
        lines={["Visit the House."]}
        text="Meet the tailors, handle the cloth and begin a garment that is yours alone."
      />
    </>
  );
}
