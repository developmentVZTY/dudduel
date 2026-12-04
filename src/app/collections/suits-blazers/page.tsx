import Link from "next/link";
import { CutsGallery, type Cut } from "@/components/suits/CutsGallery";
import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { bespokeIncludes } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "Bespoke Suits & Blazers in Chennai",
  name: "Suits & Blazers",
  description:
    "Bespoke suits and blazers by Dudduel Co., Chennai: single-breasted, double-breasted and three-piece suits, tuxedos and blazers, drafted by hand.",
  path: "/collections/suits-blazers",
  preview: "suits-blazers",
  keywords: [
    "single-breasted suit",
    "double-breasted suit",
    "three-piece suit",
    "business suits Chennai",
    "tuxedo Chennai",
    "formal blazers",
  ],
};

export const metadata = pageMeta(page);

const cuts: Cut[] = [
  {
    id: "single-breasted",
    title: "Single-breasted",
    text: "The cleanest line in tailoring. One row of buttons, a long lapel, nothing to distract from the cut.",
    image: "suitGreyMaroon",
    alt: "A man in a light grey single-breasted suit with a maroon tie and glasses, one hand in his pocket",
    position: "50% 40%",
  },
  {
    id: "double-breasted",
    title: "Double-breasted",
    text: "Overlapping fronts and a broader chest. The most assertive silhouette in the wardrobe.",
    image: "suitDbIvory",
    alt: "A man in an ivory double-breasted suit checking his watch, a leather briefcase in hand",
    position: "50% 30%",
  },
  {
    id: "three-piece",
    title: "Three-piece",
    text: "Jacket, trousers and waistcoat for formal occasions. Composed with the jacket on, complete with it off.",
    image: "suitBlueCheck",
    alt: "A man in a blue checked three-piece suit and red tie seated on a bench, another in a beige suit standing behind him",
    position: "50% 65%",
  },
  {
    id: "business-suits",
    title: "Business suits",
    text: "The classic two-piece for business or events, cut to carry a long day without losing its shape.",
    image: "suitGreyDoor",
    alt: "A man in a pale grey suit and sunglasses standing at a polished wooden door",
    position: "50% 0%",
  },
  {
    id: "tuxedos",
    title: "Tuxedos",
    text: "Elegant black-tie attire for galas and weddings. The most formal jacket you can own.",
    image: "tuxedoBeaded",
    alt: "A black tuxedo with a beaded shawl lapel and matching bow tie, shown on a tailor's form",
    position: "50% 0%",
  },
  {
    id: "formal-blazers",
    title: "Formal blazers",
    text: "A structured jacket worn with a tie, for the occasions that sit just short of a full suit.",
    image: "blazerTan",
    alt: "A man in a tan blazer, brown tie and cream trousers carrying a leather briefcase on a city street",
    position: "50% 100%",
  },
];

const foundations = [
  { name: "Two-piece suit", text: "Classic jacket and trousers for business or events." },
  { name: "Three-piece suit", text: "Jacket, trousers and waistcoat for formal occasions." },
  { name: "Tuxedo", text: "Elegant black-tie attire for galas and weddings." },
  { name: "Blazer", text: "Versatile and stylish for semi-formal occasions." },
];

export default function SuitsBlazersPage() {
  return (
    <>
      <JsonLd
        data={pageSchema({
          ...page,
          type: "CollectionPage",
          parents: [{ name: "Collections", path: "/collections" }],
          items: cuts.map((cut) => ({ name: cut.title, description: cut.text, path: `${page.path}#${cut.id}` })),
        })}
      />
      {/* ---------------------------------------------------------- Hero */}
      <section className="grid bg-espresso text-ivory lg:min-h-svh lg:grid-cols-12">
        <div className="relative h-[68svh] lg:col-span-5 lg:h-auto">
          <Photo
            fill
            name="suitNoir02"
            alt="A man in a black suit laughing, one hand raised to his face, photographed in black and white"
            sizes="(min-width: 1024px) 42vw, 100vw"
            quality={85}
            position="50% 22%"
            preload
          />
          <div aria-hidden className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-espresso/80 to-transparent" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-espresso to-transparent lg:hidden" />
        </div>
        <div className="flex flex-col justify-end px-(--gutter) pb-14 pt-6 lg:col-span-7 lg:pb-20 lg:pl-[5vw] lg:pt-40">
          <p className="t-note text-champagne" data-fade data-delay={0.7}>
            Classic Suiting
          </p>
          <Lines as="h1" className="t-title mt-4" lines={["Suits &", "Blazers"]} delay={0.2} />
          <p className="t-lead mt-9 max-w-[33ch] text-ivory/80" data-fade data-delay={0.9}>
            The foundation of power. Impeccably tailored suits for the modern executive, each piece
            cut from the finest European wools.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------ The cuts */}
      <CutsGallery cuts={cuts} />

      {/* --------------------------------------------- Custom-fit options */}
      <section className="sec border-t border-espresso/12">
        <div className="wrap grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-6">
            <Lines as="h2" className="t-h2" lines={["Cut to you,", "and to no one else."]} />
            <p className="measure mt-8 text-charcoal/80">
              More than thirty measurements are taken before a pattern is drawn. From there, every
              decision is yours: the cloth, the lining, the buttons, the monogram inside the jacket.
            </p>

            <ul className="mt-12">
              {bespokeIncludes.map((item) => (
                <li
                  key={item}
                  className="border-t border-espresso/15 py-4 font-display text-[1.35rem] leading-snug last:border-b"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="t-note mt-8 text-walnut">
              Typically 3 days to 4 weeks from first consultation to final fitting, depending on
              fabric selection and customisations.
            </p>
            <Link href="/bespoke-experience" className="btn btn-espresso mt-10">
              See How a Suit Is Made
            </Link>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Photo
              name="suitNavyStripe"
              alt="A man in a navy pinstripe double-breasted suit standing against a red panelled wall"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="aspect-[3/5]"
              unveil
            />
            <dl className="mt-10">
              {foundations.map((item) => (
                <div
                  key={item.name}
                  className="grid gap-x-6 border-t border-espresso/15 py-4 sm:grid-cols-[11rem_1fr]"
                >
                  <dt className="font-display text-[1.3rem] leading-snug">{item.name}</dt>
                  <dd className="text-charcoal/75">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ----------------------------------------- Fabric and finishing */}
      <section className="bg-charcoal text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Photo
              name="stageDetail"
              alt="The chest of a navy double-breasted jacket: gilt buttons, a patterned silk tie and a folded pocket square"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[46rem]"
              quality={85}
              position="50% 30%"
              parallax
            />
          </div>
          <div className="flex flex-col justify-center px-(--gutter) py-20 lg:col-span-5 lg:px-[5vw] lg:py-28">
            <Lines as="h2" className="t-h2" lines={["Fabric and", "finishing"]} />
            <p className="mt-8 text-ivory/75">
              Suiting is cut from Italian and European wools, chosen with you from over a thousand
              cloths at the atelier. The finishing is done by hand.
            </p>
            <ul className="mt-10">
              {["Hand-stitched buttonholes", "Hand-rolled lapels", "Invisible finishing", "Custom linings, buttons and monogramming"].map(
                (item) => (
                  <li
                    key={item}
                    className="border-t border-ivory/15 py-4 font-display text-[1.35rem] leading-snug last:border-b"
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
            <Link href="/fabrics-craftsmanship" className="link-line mt-10 self-start">
              Fabrics and craftsmanship
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Worn, on stage */}
      <section className="sec">
        <div className="wrap grid gap-y-10 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <figure className="lg:col-span-5 lg:col-start-2">
            <Photo
              name="stage02"
              alt="A performer on stage in a dark green double-breasted suit with gilt buttons, singing into a microphone"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="aspect-[3/4]"
              position="50% 35%"
              unveil
            />
            <figcaption className="t-note mt-4 text-walnut">
              Double-breasted, bottle green, under stage lights
            </figcaption>
          </figure>
          <div className="lg:col-span-4 lg:col-start-8 lg:pb-16">
            <Lines as="h2" className="t-h2" lines={["Made to be", "seen in."]} />
            <p className="mt-6 text-charcoal/80">
              A suit earns its keep in motion: on a stage, across a street, through a long evening.
              The journal follows our work out of the atelier and into the world.
            </p>
            <Link href="/journal" className="link-line mt-8">
              Open the lookbook
            </Link>
          </div>
        </div>
      </section>

      <ConsultationBand
        image="suitsStudio"
        alt="Three men in dark green, grey and navy pinstripe suits in a studio with a red panelled wall and a pale green sofa"
        position="22% 50%"
        wide
        tone="espresso"
        lines={["Begin with", "a conversation."]}
        reverse
      />
    </>
  );
}
