import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { images, type ImageKey } from "@/lib/images.generated";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Fabrics & Craftsmanship",
  description:
    "Italian wools, Indian silks and rare cottons from heritage mills. Over a thousand cloths and hand-finished details at Dudduel Co., Chennai.",
  path: "/fabrics-craftsmanship",
  image: images.champagneDetail01,
});

/** Five lengths of cloth, hung at different drops. */
const lengths: Array<{ image: ImageKey; alt: string; drop: string; position?: string; hide?: boolean }> = [
  {
    image: "roseDetail02",
    alt: "Rose cloth covered in tonal floral embroidery, with a folded pocket square",
    drop: "h-[58%]",
    hide: true,
  },
  {
    image: "champagneDetail01",
    alt: "Champagne jacquard in close view, beneath strands of coral",
    drop: "h-[86%]",
    position: "40% 60%",
  },
  {
    image: "navyDetail",
    alt: "The embroidered collar and worked metal buttons of a navy bandhgala",
    drop: "h-[68%]",
    position: "50% 25%",
  },
  {
    image: "nehruDetail01",
    alt: "Pale blue damask brocade under a hand wearing a statement ring",
    drop: "h-[94%]",
    position: "30% 50%",
  },
  {
    image: "pearlDetail03",
    alt: "Ivory cloth with white-on-white embroidery beneath an emerald necklace",
    drop: "h-[62%]",
    position: "60% 70%",
    hide: true,
  },
];

const cloths = [
  {
    name: "Wool",
    use: "Suits, blazers, tuxedos",
    text: "The backbone of suiting. Wool breathes, drapes cleanly and recovers its shape after a long day. Our suiting draws on fine Italian and European wools.",
  },
  {
    name: "Cotton",
    use: "Shirts, trousers, light jackets",
    text: "Crisp and cool against the skin. We keep rare cottons for shirts, summer trousers and jackets that are worn close.",
  },
  {
    name: "Linen",
    use: "Daytime tailoring, warm weather",
    text: "Light, dry and textured, with an ease that suits Chennai’s warmth. For relaxed tailoring and celebrations held in daylight.",
  },
  {
    name: "Jacquards",
    use: "Sherwanis, bandhgalas, half-jackets",
    text: "Pattern woven into the cloth itself rather than printed on it. Jacquards and brocades carry our sherwanis, bandhgalas and half-jackets.",
  },
  {
    name: "Linings",
    use: "The inside of every jacket",
    text: "The lining is chosen as carefully as the cloth it sits behind, and it is yours to choose at the consultation.",
  },
];

const care = [
  "Brush your suit gently after each wear to remove dust.",
  "Hang it on a wide, shaped wooden hanger to maintain the shoulder structure.",
  "Store it in a breathable garment bag, away from direct sunlight and humidity.",
  "Allow your suit to rest between wears.",
  "Avoid frequent dry cleaning. Spot clean when possible.",
  "Use cedar blocks or lavender sachets to deter moths.",
];

export default function FabricsPage() {
  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative isolate flex h-svh min-h-[40rem] items-end overflow-hidden bg-espresso text-ivory">
        <div className="absolute inset-0 -z-10 grid grid-cols-3 gap-2 px-2 lg:grid-cols-5 lg:gap-3 lg:px-3">
          {lengths.map((length, index) => (
            <div key={length.image} className={length.hide ? "hidden lg:block" : undefined}>
              <Photo
                name={length.image}
                alt={length.alt}
                sizes="(min-width: 1024px) 20vw, 34vw"
                className={length.drop}
                position={length.position}
                quality={85}
                preload={!length.hide}
                unveil
                delay={0.15 + index * 0.1}
              />
            </div>
          ))}
        </div>
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-espresso/90 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-linear-to-t from-espresso via-espresso/80 to-transparent" />

        <div className="wrap pb-12 lg:pb-16">
          <Lines
            as="h1"
            className="t-title"
            lines={["Fabrics &", "Craftsmanship"]}
            delay={0.5}
          />
          <p className="t-lead mt-8 max-w-[34ch] text-ivory/85" data-fade data-delay={1.1}>
            Cloth is where every garment begins. Cut and character follow.
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------- Statement */}
      <section className="sec">
        <div className="wrap grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          <Lines
            as="h2"
            className="t-h2 lg:col-span-8"
            lines={["Italian wools, Indian silks,", "rare cottons. Sourced", "from heritage mills."]}
          />
          <div className="lg:col-span-3 lg:col-start-10 lg:pt-4">
            <p className="text-charcoal/80">
              Over a thousand premium fabrics wait at the atelier. You are welcome to handle every
              one of them: weight, drape and colour are best judged in the hand and by daylight.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Index of cloth */}
      <section className="pb-[clamp(5rem,11.5vw,11.5rem)]">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Photo
                name="champagneDetail03"
                alt="The torso of a champagne brocade sherwani with a draped stole and coral necklace"
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="aspect-[4/5]"
                unveil
              />
              <p className="t-note mt-4 text-walnut">Jacquard, cut for a sherwani</p>
            </div>
          </div>

          <dl className="lg:col-span-7 lg:col-start-6">
            {cloths.map((cloth) => (
              <div
                key={cloth.name}
                className="grid gap-x-10 gap-y-3 border-t border-espresso/15 py-9 last:border-b sm:grid-cols-[13rem_1fr] lg:grid-cols-[16rem_1fr] lg:py-12 xl:grid-cols-[19rem_1fr]"
              >
                <dt>
                  <span className="t-h2 block">{cloth.name}</span>
                  <span className="t-note mt-2 block text-walnut">{cloth.use}</span>
                </dt>
                <dd className="max-w-md text-charcoal/80 sm:pt-3">{cloth.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ----------------------------------------- Buttons and finishing */}
      <section className="sec bg-espresso text-ivory">
        <div className="wrap grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <Lines as="h2" className="t-h2" lines={["The details", "that define"]} />
            <p className="mt-8 max-w-sm text-ivory/75">
              Hand-stitched buttonholes. Hand-rolled lapels. Invisible finishing. Buttons, linings
              and monogramming are chosen by you; the hours of handwork are ours.
            </p>
            <figure className="mt-14 w-4/5 lg:w-[72%]">
              <Photo
                name="roseDetail01"
                alt="A rose embroidered sherwani worn with layered turquoise beads and a pocket square"
                sizes="(min-width: 1024px) 28vw, 80vw"
                className="aspect-[3/4]"
                unveil
              />
              <figcaption className="t-note mt-3 text-champagne">Tonal embroidery on rose</figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <figure>
              <Photo
                name="stageDetail"
                alt="Gilt buttons, a patterned silk tie and a pocket square on a navy double-breasted jacket"
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="aspect-[5/6]"
                quality={85}
                position="50% 30%"
                unveil
              />
              <figcaption className="t-note mt-3 text-champagne">
                Gilt buttons on a navy double-breasted jacket
              </figcaption>
            </figure>
            <figure className="ml-auto mt-10 w-3/5">
              <Photo
                name="ivoryDetail01"
                alt="Hands fastening an ivory jacquard jacket, a jewelled brooch on the lapel"
                sizes="(min-width: 1024px) 28vw, 60vw"
                className="aspect-square"
                position="50% 60%"
                unveil
              />
              <figcaption className="t-note mt-3 text-champagne">Ivory jacquard, fastened by hand</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- In close view */}
      <section className="sec" aria-labelledby="close-title">
        <div className="wrap">
          <Lines as="h2" id="close-title" className="t-h2" lines={["In close view"]} />
          <div className="mt-12 grid grid-cols-6 gap-3 lg:mt-16 lg:grid-cols-12 lg:gap-6">
            <Photo
              name="floralDetail"
              alt="The collar of an ivory floral sherwani worn with strands of ruby beads"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="col-span-6 aspect-[3/2] lg:col-span-7"
              unveil
            />
            <Photo
              name="pearlDetail01"
              alt="An emerald bead necklace with a gold pendant on white embroidered cloth"
              sizes="(min-width: 1024px) 40vw, 50vw"
              className="col-span-3 aspect-[3/4] lg:col-span-5 lg:aspect-auto"
              position="50% 60%"
              unveil
            />
            <Photo
              name="ivoryDetail03"
              alt="A jewelled horse brooch on the lapel of an ivory jacquard jacket"
              sizes="(min-width: 1024px) 31vw, 50vw"
              className="col-span-3 aspect-[3/4] lg:col-span-4 lg:col-start-2"
              position="50% 60%"
              unveil
            />
            <Photo
              name="nehruDetail02"
              alt="Blue damask brocade with a matching pocket square, arms folded across the chest"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="col-span-6 aspect-[4/3] lg:col-span-5 lg:col-start-7 lg:mt-20"
              position="40% 35%"
              unveil
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Suit care */}
      <section className="bg-champagne/45 py-[clamp(4.5rem,9vw,9rem)]">
        <div className="wrap grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <Lines as="h2" className="t-h2" lines={["Caring for", "a wool suit"]} />
            <p className="mt-6 max-w-sm text-charcoal/80">
              Good cloth improves with wear if it is looked after. Alterations and care are part
              of every commission.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {care.map((item) => (
              <li
                key={item}
                className="border-t border-espresso/20 py-4 font-display text-[1.3rem] leading-snug last:border-b"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationBand
        image="roseDetail03"
        alt="Clasped hands against a rose sherwani dense with tonal embroidery"
        tone="espresso"
        lines={["Come and handle", "the cloth."]}
        text="Photographs only go so far. See and feel the fabrics at the atelier, or book an appointment at home."
      />
    </>
  );
}
