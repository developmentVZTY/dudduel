import type { Metadata } from "next";
import Link from "next/link";
import { HeroSlides } from "@/components/home/HeroSlides";
import { Reviews } from "@/components/home/Reviews";
import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import { bespokeSteps, craftPillars } from "@/lib/content";
import type { ImageKey } from "@/lib/images.generated";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Bespoke Suits and Indian Couture in Chennai",
    description:
      "Dudduel Co. is a bespoke tailoring house for men in T. Nagar, Chennai. Bespoke suits, wedding suits, sherwanis and bandhgalas, cut by hand to your measurements.",
    path: "/",
  }),
  title: { absolute: "Dudduel Co. | Bespoke Suits and Indian Couture in Chennai" },
};

const signature: Array<{
  title: string;
  line: string;
  text: string;
  cta: string;
  href: string;
  image: ImageKey;
  alt: string;
  position?: string;
  frame: string;
  sizes: string;
  className: string;
}> = [
  {
    title: "Classic Suiting",
    line: "The foundation of power",
    text: "Impeccably tailored suits for the modern executive, each piece cut from the finest European wools.",
    cta: "Explore suits and blazers",
    href: "/collections/suits-blazers",
    image: "suitsStreet01",
    alt: "Seven men in tailored suits of cream, sage, navy and grey crossing a city street",
    position: "50% 64%",
    frame: "aspect-[5/6]",
    sizes: "(min-width: 1024px) 46vw, 100vw",
    className: "lg:col-span-6",
  },
  {
    title: "Royal Heritage",
    line: "Indian couture, redefined",
    text: "Sherwanis and bandhgalas that honour tradition while commanding contemporary spaces.",
    cta: "Explore wedding and Indian couture",
    href: "/collections/wedding-indian-couture",
    image: "champagne02",
    alt: "A groom in a champagne brocade sherwani with a coral necklace and silk safa",
    position: "50% 30%",
    frame: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 31vw, 100vw",
    className: "lg:col-span-4 lg:col-start-9 lg:mt-56",
  },
  {
    title: "Essential Layers",
    line: "Refined foundations",
    text: "Premium shirts, trousers and accessories that complete the Dudduel Co. wardrobe.",
    cta: "View all collections",
    href: "/collections",
    image: "ivoryDetail03",
    alt: "A jewelled horse brooch pinned to the lapel of an ivory jacquard jacket",
    position: "50% 62%",
    frame: "aspect-[5/4]",
    sizes: "(min-width: 1024px) 38vw, 100vw",
    className: "lg:col-span-5 lg:col-start-4 lg:mt-24",
  },
];

const swatches: Array<{ image: ImageKey; alt: string; caption: string; position?: string }> = [
  {
    image: "champagneDetail01",
    alt: "Champagne silk brocade in close view, beneath strands of coral",
    caption: "Silk brocade, champagne",
    position: "40% 70%",
  },
  {
    image: "roseDetail02",
    alt: "Rose cloth covered in tonal floral embroidery, with a folded pocket square",
    caption: "Tonal embroidery, rose",
  },
  {
    image: "navyDetail",
    alt: "The embroidered collar and worked metal buttons of a navy bandhgala",
    caption: "Embroidered collar, navy",
    position: "50% 20%",
  },
  {
    image: "pearlDetail03",
    alt: "Ivory cloth with white-on-white embroidery under an emerald necklace",
    caption: "White-on-white embroidery",
    position: "60% 70%",
  },
  {
    image: "nehruDetail02",
    alt: "Pale blue brocade with a woven damask pattern and matching pocket square",
    caption: "Damask brocade, sky",
    position: "40% 40%",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative isolate flex h-svh min-h-[40rem] flex-col justify-end overflow-hidden bg-espresso text-ivory">
        <HeroSlides />
        <div className="wrap relative z-10 pb-9 lg:pb-12">
          <p className="t-note text-champagne" data-fade data-delay={0.85}>
            Bespoke tailoring for men. T. Nagar, Chennai.
          </p>
          <Lines as="h1" className="t-hero mt-3 lg:mt-4" lines={["Crafted", "for Power."]} delay={0.2} />
          <div
            className="mt-7 flex flex-col gap-7 lg:mt-9 lg:flex-row lg:items-end lg:gap-16"
            data-fade
            data-delay={1}
          >
            <p className="t-lead max-w-[25ch] text-ivory/90">
              Where precision tailoring meets the individuality of the modern gentleman.
            </p>
            <div className="flex flex-wrap items-center gap-x-9 gap-y-5">
              <Link href="/collections" className="btn btn-ivory">
                Explore the Collection
              </Link>
              <Link href="/contact#appointment" className="link-line">
                Book a Private Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- The House of Dudduel */}
      <section className="sec">
        <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:items-center lg:gap-x-10">
          <div className="relative pb-16 lg:col-span-6 lg:pb-24">
            <figure className="w-[80%]">
              <Photo
                name="ivoryPortrait"
                alt="A man in an ivory jacquard bandhgala with a jewelled brooch, seated and turned towards the camera"
                sizes="(min-width: 1024px) 38vw, 80vw"
                className="aspect-[4/5]"
                position="35% 30%"
                unveil
              />
              <figcaption className="t-note mt-4 max-w-[62%] text-walnut">
                Ivory jacquard bandhgala, jewelled brooch
              </figcaption>
            </figure>
            <div className="absolute bottom-0 right-0 w-[44%] border-[0.6rem] border-ivory lg:border-[0.9rem]">
              <Photo
                name="suitNoir02"
                alt="A man in a black suit laughing, hand raised to his face, photographed in black and white"
                sizes="(min-width: 1024px) 20vw, 44vw"
                className="aspect-[3/4]"
                position="50% 25%"
                unveil
                delay={0.2}
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Lines as="h2" className="t-h2" lines={["The House", "of Dudduel"]} />
            <p className="t-lead mt-7 italic text-walnut">Armour for men.</p>
            <div className="measure mt-8 space-y-5 text-charcoal/80">
              <p>
                Dudduel Co. was born from a singular vision: to redefine menswear for the modern
                gentleman who commands respect without demanding attention. We believe true luxury
                lies not in ostentation, but in the perfect harmony of cut, cloth and character.
              </p>
              <p>
                Our atelier bridges Eastern elegance with Western precision. Bespoke suits that
                define presence, and Indian wear that honours heritage while embracing the future.
              </p>
            </div>
            <Link href="/the-house" className="link-line mt-10">
              Read about the House
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------ Signature collections */}
      <section className="pb-[clamp(5rem,11.5vw,11.5rem)]">
        <div className="wrap">
          <div className="flex flex-col gap-6 border-t border-espresso/15 pt-10 lg:flex-row lg:items-end lg:justify-between">
            <Lines as="h2" className="t-h2" lines={["Three collections,", "one standard."]} />
            <Link href="/collections" className="link-line mb-2 self-start lg:self-auto">
              View all collections
            </Link>
          </div>

          <div className="mt-14 grid gap-y-20 lg:mt-24 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
            {signature.map((item) => (
              <article key={item.title} className={item.className}>
                <Link href={item.href} className="zoom block">
                  <Photo
                    name={item.image}
                    alt={item.alt}
                    sizes={item.sizes}
                    className={item.frame}
                    position={item.position}
                    unveil
                  />
                  <span className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <span className="t-h3 block">{item.title}</span>
                    <span className="t-note block text-walnut">{item.line}</span>
                  </span>
                  <span className="mt-3 block max-w-md text-charcoal/75">{item.text}</span>
                  <span className="link-line mt-6">{item.cta}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------- The bespoke experience */}
      <section className="sec bg-espresso text-ivory">
        <div className="wrap grid gap-y-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-36">
              <Lines as="h2" className="t-h2" lines={["Made for you.", "And only you."]} />
              <p className="t-lead mt-8 max-w-[31ch] text-ivory/80">
                True bespoke is an intimate journey. From the first handshake to the final stitch, we
                craft not just a garment, but a relationship built on trust, precision and shared
                vision.
              </p>
              <Link href="/bespoke-experience" className="btn btn-line-light mt-10">
                Follow the Bespoke Journey
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Photo
              name="ivoryDetail01"
              alt="Hands fastening the front of an ivory jacquard jacket"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="aspect-[16/11]"
              position="50% 66%"
              unveil
            />
            <ol className="mt-10">
              {bespokeSteps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[3.25rem_1fr] items-baseline gap-x-4 border-t border-ivory/15 py-5 last:border-b sm:grid-cols-[4rem_15rem_1fr]"
                >
                  <span className="font-display text-xl text-gold">{step.number}</span>
                  <h3 className="font-display text-[1.6rem] leading-tight">{step.title}</h3>
                  <p className="col-start-2 mt-1 text-ivory/65 sm:col-start-3 sm:mt-0">{step.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Craftsmanship */}
      <section className="sec">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:items-center lg:gap-x-10">
          <div className="lg:col-span-6">
            <Photo
              name="nehruDetail01"
              alt="A hand resting on the chest of a pale blue brocade half-jacket, a statement ring on one finger"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/5] lg:aspect-[5/6]"
              parallax
            />
          </div>
          <div className="px-(--gutter) lg:col-span-5 lg:col-start-8 lg:pl-0">
            <Lines as="h2" className="t-h2" lines={["Mastery in", "every stitch."]} />
            <p className="measure mt-8 text-charcoal/80">
              At Dudduel Co., craftsmanship is not a marketing term. It is our religion. Each
              garment passes through the hands of master artisans who have dedicated their lives to
              the pursuit of sartorial perfection.
            </p>
            <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {craftPillars.map((pillar) => (
                <div key={pillar.title} className="border-t border-espresso/15 py-6">
                  <dt className="font-display text-[1.55rem] leading-tight">{pillar.title}</dt>
                  <dd className="mt-2 text-charcoal/75">{pillar.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/fabrics-craftsmanship" className="link-line mt-8">
              Fabrics and craftsmanship
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- Fabrics and materials */}
      <section className="overflow-hidden bg-champagne/45 py-[clamp(4.5rem,9vw,9rem)]">
        <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <Lines
            as="h2"
            className="t-h2 lg:col-span-7"
            lines={["Over a thousand cloths.", "One that is yours."]}
          />
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-charcoal/80">
              Italian wools, Indian silks and rare cottons, sourced from heritage mills and waiting
              at the atelier to be handled, compared and chosen.
            </p>
            <Link href="/fabrics-craftsmanship" className="link-line mt-6">
              Explore the cloth
            </Link>
          </div>
        </div>

        <div
          className="rail mt-14 lg:mt-20"
          tabIndex={0}
          role="region"
          aria-label="Cloth and embroidery in close view. Scroll sideways for more."
        >
          <ul className="flex w-max gap-4 px-(--gutter) lg:gap-6">
            {swatches.map((swatch) => (
              <li key={swatch.image} className="w-[64vw] shrink-0 sm:w-[38vw] lg:w-[23vw]">
                <Photo
                  name={swatch.image}
                  alt={swatch.alt}
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 38vw, 64vw"
                  className="aspect-[3/4]"
                  position={swatch.position}
                />
                <p className="t-note mt-4 text-walnut">{swatch.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------- Wedding and occasion wear */}
      <section className="relative isolate flex h-[92svh] min-h-[38rem] items-end overflow-hidden bg-espresso text-ivory">
        <Photo
          fill
          name="groomsWide"
          alt="A groom and two groomsmen in ivory sherwanis and silk safas greeting one another on the steps of a mansion"
          sizes="100vw"
          quality={85}
          position="50% 42%"
          className="-z-10"
          parallax
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/95 via-espresso/35 to-espresso/10" />
        <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-3/4 bg-linear-to-r from-espresso/70 to-transparent" />
        <div className="wrap pb-14 lg:pb-20">
          <p className="t-note text-champagne">Royal Heritage</p>
          <Lines
            as="h2"
            className="t-h2 mt-3"
            lines={["For weddings, and life’s", "defining moments."]}
          />
          <Link href="/collections/wedding-indian-couture" className="btn btn-ivory mt-9">
            Explore Wedding and Indian Couture
          </Link>
        </div>
      </section>

      {/* ---------------------------------------------- Editorial lookbook */}
      <section className="sec">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Lines as="h2" className="t-h2" lines={["From the journal"]} />
            <Link href="/journal" className="link-line mb-2 self-start lg:self-auto">
              Open the lookbook
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-6 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0">
            <Photo
              name="emerald02"
              alt="A man in an emerald printed long jacket walking past a carved stone doorway"
              sizes="(min-width: 1024px) 23vw, 50vw"
              className={cn("col-span-3 aspect-[3/4] lg:col-span-3 lg:mt-28")}
              position="50% 30%"
              unveil
            />
            <Photo
              name="blazerRouge02"
              alt="A man in a red blazer and burgundy shirt seated in a vintage convertible"
              sizes="(min-width: 1024px) 40vw, 50vw"
              className="col-span-3 aspect-[3/4] lg:col-span-5 lg:aspect-[4/5]"
              position="50% 40%"
              unveil
            />
            <Photo
              name="rose01"
              alt="A groom in a rose embroidered sherwani with a turquoise necklace on a marble balcony"
              sizes="(min-width: 1024px) 23vw, 34vw"
              className="col-span-2 aspect-[2/3] lg:col-span-3 lg:col-start-10 lg:mt-56"
              position="60% 40%"
              unveil
            />
            <Photo
              name="navyPortrait"
              alt="A man in a navy bandhgala with an embroidered collar, looking away from the camera"
              sizes="(min-width: 1024px) 31vw, 66vw"
              className="col-span-4 aspect-[4/3] lg:col-span-4 lg:col-start-2 lg:-mt-12 lg:aspect-square"
              position="50% 25%"
              unveil
            />
            <Photo
              name="suitsStreet02"
              alt="A group of men in tailored suits walking across a street, palms behind them"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="col-span-6 aspect-[3/2] lg:col-span-5 lg:col-start-7 lg:mt-16"
              position="50% 70%"
              unveil
            />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Reviews */}
      <section className="sec border-t border-espresso/10 bg-white">
        <div className="wrap grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          <h2 className="t-note text-walnut lg:col-span-3">What our clients say</h2>
          <div className="lg:col-span-8 lg:col-start-5">
            <Reviews />
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- Consultation */}
      <ConsultationBand
        image="ivoryGarden02"
        alt="A man in an ivory bandhgala jacket smiling as he fastens the front button, in a garden"
        position="50% 25%"
      />
    </>
  );
}
