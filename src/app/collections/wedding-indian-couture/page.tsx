import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/site";

const page = {
  title: "Wedding Sherwanis & Indian Couture in Chennai",
  name: "Wedding & Indian Couture",
  description:
    "Wedding suits, sherwanis, bandhgalas, Indo-western ensembles and reception wear by Dudduel Co., Chennai. Custom wedding styling for the whole wedding party.",
  path: "/collections/wedding-indian-couture",
  preview: "wedding-indian-couture",
  keywords: [
    "wedding sherwani Chennai",
    "bandhgala suit",
    "Indo-western wedding wear",
    "half-jacket",
    "reception suit",
    "wedding styling Chennai",
  ],
};

export const metadata = pageMeta(page);

export default function WeddingPage() {
  return (
    <>
      <JsonLd
        data={pageSchema({
          ...page,
          type: "CollectionPage",
          parents: [{ name: "Collections", path: "/collections" }],
          items: [
            { name: "Sherwanis", path: `${page.path}#sherwanis` },
            { name: "Bandhgalas", path: `${page.path}#bandhgalas` },
            { name: "Indo-western", path: `${page.path}#indo-western` },
            { name: "Half-jackets", path: `${page.path}#half-jackets` },
            { name: "Wedding suits and reception wear", path: `${page.path}#wedding-suits` },
          ],
        })}
      />
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative isolate flex h-svh min-h-[40rem] items-end overflow-hidden bg-espresso text-ivory">
        <div className="absolute inset-0 -z-10 grid gap-px lg:grid-cols-3">
          <Photo
            name="champagne01"
            alt="A groom in a champagne brocade sherwani and draped stole beside a crystal chandelier"
            sizes="34vw"
            className="hidden h-full lg:block"
            position="50% 30%"
            quality={85}
            preload
          />
          <Photo
            name="rose02"
            alt="A groom in a rose embroidered sherwani and ivory safa on a marble balcony, chandelier glowing behind"
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="h-full"
            position="50% 30%"
            quality={85}
            preload
          />
          <Photo
            name="pearl01"
            alt="A groom in a white embroidered sherwani and emerald necklace walking from a tall doorway"
            sizes="34vw"
            className="hidden h-full lg:block"
            position="50% 30%"
            quality={85}
            preload
          />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-espresso via-espresso/45 to-espresso/15" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-espresso/80 to-transparent" />

        <div className="wrap pb-12 lg:pb-16">
          <p className="t-note text-champagne" data-fade data-delay={0.7}>
            Royal Heritage
          </p>
          <Lines as="h1" className="t-title mt-4" lines={["Wedding &", "Indian Couture"]} delay={0.2} />
          <p className="t-lead mt-8 max-w-[36ch] text-ivory/85" data-fade data-delay={0.9}>
            Indian couture, redefined. Sherwanis and bandhgalas that honour tradition while
            commanding contemporary spaces.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------ Sherwanis */}
      <section id="sherwanis" className="sec">
        <div className="wrap grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <Lines as="h2" className="t-h2" lines={["Sherwanis"]} />
              <p className="t-lead mt-5 italic text-walnut">
                Regal long coats for weddings and celebrations.
              </p>
              <p className="mt-6 max-w-sm text-charcoal/80">
                Brocades that catch candlelight, tonal embroidery that rewards a second look, and a
                stole draped the way you intend to wear it. Each is cut to your measurements and
                fitted until it sits as it should.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7 lg:col-start-6 lg:gap-6">
            <figure>
              <Photo
                name="champagne02"
                alt="A groom in a champagne brocade sherwani with coral necklace and silk safa"
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="aspect-[2/3]"
                position="50% 30%"
                unveil
              />
              <figcaption className="t-note mt-3 text-walnut">Champagne brocade, draped stole</figcaption>
            </figure>
            <figure className="mt-16 lg:mt-32">
              <Photo
                name="rose03"
                alt="A groom in a rose sherwani leaning on a balustrade, turquoise beads at his neck"
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="aspect-[2/3]"
                position="50% 35%"
                unveil
              />
              <figcaption className="t-note mt-3 text-walnut">Rose, tonal embroidery</figcaption>
            </figure>
            <figure className="-mt-6 lg:-mt-16">
              <Photo
                name="champagneDetail02"
                alt="Hands clasped over a champagne brocade sherwani, a coral and gold pendant above"
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="aspect-[4/5]"
                unveil
              />
            </figure>
            <figure className="mt-10 lg:mt-16">
              <Photo
                name="floral01"
                alt="A groom in an ivory floral sherwani and safa standing in a garden"
                sizes="(min-width: 1024px) 28vw, 50vw"
                className="aspect-[2/3]"
                position="50% 35%"
                unveil
              />
              <figcaption className="t-note mt-3 text-walnut">Ivory floral jacquard</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- Bandhgalas */}
      <section id="bandhgalas" className="bg-espresso text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Photo
              name="navy02"
              alt="A man in a navy bandhgala with embroidered cuffs and a pleated drape on garden steps"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[52rem]"
              position="50% 40%"
              parallax
            />
          </div>
          <div className="flex flex-col justify-center px-(--gutter) py-20 lg:col-span-6 lg:px-[6vw] lg:py-28">
            <Lines as="h2" className="t-h2" lines={["Bandhgalas"]} />
            <p className="t-lead mt-5 italic text-champagne">
              The Nehru-collared jacket, sharp and elegant.
            </p>
            <p className="mt-6 max-w-md text-ivory/75">
              Closed at the throat and cut close through the chest, the bandhgala is the most
              disciplined garment in Indian tailoring. Ours carry their detail quietly: an
              embroidered collar, a worked button, a drape that moves when you do.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-4 lg:gap-6">
              <figure>
                <Photo
                  name="navyPortrait"
                  alt="A man in a navy bandhgala with a silver-embroidered collar, looking to one side"
                  sizes="(min-width: 1024px) 19vw, 50vw"
                  className="aspect-[3/4]"
                  position="50% 25%"
                  unveil
                />
                <figcaption className="t-note mt-3 text-champagne">Navy, embroidered collar</figcaption>
              </figure>
              <figure>
                <Photo
                  name="ivoryPortrait"
                  alt="A man in an ivory jacquard bandhgala with a jewelled brooch, seated"
                  sizes="(min-width: 1024px) 19vw, 50vw"
                  className="aspect-[3/4]"
                  position="35% 30%"
                  unveil
                  delay={0.1}
                />
                <figcaption className="t-note mt-3 text-champagne">Ivory jacquard, jewelled brooch</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Indo-western */}
      <section id="indo-western" className="sec">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <Photo
            name="emeraldCol02"
            alt="A man in an emerald Indo-western ensemble walking between granite columns"
            sizes="(min-width: 1024px) 23vw, 100vw"
            className="hidden aspect-[1/2] lg:col-span-3 lg:block"
            unveil
          />
          <div className="lg:col-span-4 lg:col-start-5 lg:pt-10">
            <Lines as="h2" className="t-h2" lines={["Indo-western"]} />
            <p className="t-lead mt-5 italic text-walnut">
              A fusion of Indian and Western styles for a modern look.
            </p>
            <p className="mt-6 max-w-sm text-charcoal/80">
              The length of a sherwani with the ease of a jacket, worn open over a kurta and
              straight trousers. For the sangeet, the reception, and every celebration that asks
              for tradition without ceremony.
            </p>
            <Photo
              name="emerald04"
              alt="Profile of a man in an emerald printed long jacket beside a window"
              sizes="(min-width: 1024px) 31vw, 100vw"
              className="mt-12 aspect-[4/5]"
              position="50% 25%"
              unveil
            />
          </div>
          <figure className="lg:col-span-4 lg:col-start-9 lg:mt-40">
            <Photo
              name="emerald01"
              alt="A man in an emerald printed long jacket and matching trousers before a carved stone doorway"
              sizes="(min-width: 1024px) 31vw, 100vw"
              className="aspect-[2/3]"
              unveil
            />
            <figcaption className="t-note mt-3 text-walnut">Emerald print, gilt edging</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------------------------- Half-jackets and kurta sets */}
      <section id="half-jackets" className="bg-champagne/45 py-[clamp(4.5rem,9vw,9rem)]">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-10">
          <div className="lg:col-span-4">
            <Lines as="h2" className="t-h2" lines={["Half-jackets", "and kurta sets"]} />
            <p className="t-lead mt-5 italic text-walnut">Classic comfort, with a tailored touch.</p>
            <p className="mt-6 max-w-sm text-charcoal/80">
              Versatile and stylish for festive occasions. A brocade half-jacket over a clean
              kurta is the quickest way to look considered without looking formal.
            </p>
          </div>
          <Photo
            name="nehru01"
            alt="A man in a pale blue brocade half-jacket and ivory kurta leaning on a staircase rail"
            sizes="(min-width: 1024px) 31vw, 100vw"
            className="aspect-[3/4] lg:col-span-4 lg:col-start-6"
            position="50% 35%"
            unveil
          />
          <Photo
            name="nehruDetail02"
            alt="Close view of a blue brocade half-jacket with a matching pocket square"
            sizes="(min-width: 1024px) 23vw, 60vw"
            className="aspect-[3/4] w-3/5 lg:col-span-3 lg:col-start-10 lg:mt-40 lg:w-full"
            unveil
            delay={0.1}
          />
        </div>
      </section>

      {/* -------------------------------- Wedding suits and reception wear */}
      <section id="wedding-suits" className="sec">
        <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <Photo
            name="ivoryGarden01"
            alt="A man in an ivory suit standing on garden steps beside flowering frangipani"
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="aspect-[3/4] lg:col-span-5"
            position="50% 35%"
            unveil
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <Lines as="h2" className="t-h2" lines={["Wedding suits", "and reception wear"]} />
            <p className="t-lead mt-5 italic text-walnut">For the vows, and for the party after.</p>
            <p className="mt-6 max-w-md text-charcoal/80">
              An ivory suit for a daytime ceremony. A tuxedo for the reception. A three-piece for
              whoever gives the toast. Wedding tailoring is cut with the same bespoke
              process as our business suits, with more room for joy.
            </p>
            <Link href="/collections/suits-blazers" className="link-line mt-8">
              See suits and blazers
            </Link>
            <Photo
              name="ivoryGarden03"
              alt="A man in an ivory suit standing on a lawn before an arched window"
              sizes="(min-width: 1024px) 26vw, 66vw"
              className="ml-auto mt-14 aspect-[3/4] w-2/3 lg:w-[56%]"
              position="50% 40%"
              unveil
            />
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- The complete look */}
      <section id="complete-look" className="bg-walnut text-ivory">
        <div className="grid grid-cols-3 gap-px">
          <Photo
            name="groomsClose03"
            alt="A groom in a champagne safa and coral necklace, framed by the shoulders of two groomsmen"
            sizes="34vw"
            className="aspect-[3/4]"
            position="50% 30%"
          />
          <Photo
            name="grooms01"
            alt="Three men in ivory safas and embroidered sherwanis in close conversation"
            sizes="34vw"
            className="aspect-[3/4]"
            position="50% 30%"
          />
          <Photo
            name="pearlDetail02"
            alt="An emerald and gold necklace against a white embroidered sherwani collar"
            sizes="34vw"
            className="aspect-[3/4]"
            position="50% 30%"
          />
        </div>
        <div className="wrap grid gap-y-8 py-[clamp(4rem,8vw,8rem)] lg:grid-cols-12 lg:gap-x-10">
          <Lines as="h2" className="t-h2 lg:col-span-6" lines={["The complete look"]} />
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="t-lead text-ivory/85">
              You are dressed, not just fitted. We compose the whole look with you.
            </p>
            <p className="mt-6 text-ivory/70">
              The colour of the safa against the sherwani. The fall of the stole. The jewellery it
              will be worn with, and how it reads beside your partner. These are settled at the
              consultation, so nothing is left to the morning of the wedding.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------ Custom wedding styling */}
      <section
        id="wedding-styling"
        className="relative isolate flex min-h-[40rem] items-end overflow-hidden bg-espresso py-16 text-ivory lg:h-[96svh] lg:py-24"
      >
        <Photo
          fill
          name="groomsWide"
          alt="A groom and two groomsmen in coordinated ivory ensembles greeting each other on mansion steps"
          sizes="100vw"
          quality={85}
          position="50% 42%"
          className="-z-10"
          parallax
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/95 via-espresso/45 to-espresso/15" />
        <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-3/4 bg-linear-to-r from-espresso/80 to-transparent" />
        <div className="wrap">
          <Lines as="h2" className="t-h2" lines={["Dress the whole party", "as one composition."]} />
          <p className="t-lead mt-6 max-w-[40ch] text-ivory/85">
            Custom wedding styling for you, your family and your wedding party: one palette,
            individual fits. Begin as early as you can.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-6">
            <Link
              href="/contact?collection=Wedding%20Collection&occasion=My%20wedding#appointment"
              className="btn btn-ivory"
            >
              Book a Wedding Consultation
            </Link>
            <a
              href={whatsappLink("Hello Dudduel Co., I would like to discuss wedding styling.")}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line"
            >
              Message us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
