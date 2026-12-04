import Link from "next/link";
import { ConsultationBand } from "@/components/ui/ConsultationBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import { collections, type Collection } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { pageSchema } from "@/lib/schema";

const page = {
  title: "Collections: Suits, Blazers and Wedding Wear",
  name: "Collections",
  description:
    "Classic and bespoke suits, blazers, wedding wear, sherwanis, bandhgalas, formal wear, shirts, trousers and essentials by Dudduel Co., crafted in Chennai.",
  path: "/collections",
  preview: "collections",
  keywords: [
    "suit collections Chennai",
    "classic suits",
    "blazers",
    "formal wear",
    "shirts and trousers",
    "wedding collection",
  ],
};

export const metadata = pageMeta(page);

const byId = Object.fromEntries(collections.map((c) => [c.id, c])) as Record<string, Collection>;

function Words({ item, className, light }: { item: Collection; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={cn("t-note", light ? "text-champagne" : "text-walnut")}>{item.line}</p>
      <h2 className="t-h2 mt-3">{item.title}</h2>
      <p className={cn("mt-5 max-w-sm", light ? "text-ivory/75" : "text-charcoal/80")}>{item.text}</p>
      <Link href={item.href} className="link-line mt-8" aria-label={`Explore Collection: ${item.title}`}>
        Explore Collection
      </Link>
    </div>
  );
}

function Plate({
  item,
  frame,
  sizes,
  className,
  preload,
}: {
  item: Collection;
  frame: string;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <Link href={item.href} className={cn("zoom block", className)} tabIndex={-1}>
      <Photo
        name={item.image}
        alt={item.alt}
        sizes={sizes}
        className={frame}
        position={item.position}
        preload={preload}
        unveil
      />
    </Link>
  );
}

/** Two collections side by side: same frame, same height, text set out the same way. */
function Pair({ items }: { items: Collection[] }) {
  return (
    <div className="wrap grid gap-x-8 gap-y-20 lg:grid-cols-2 xl:gap-x-10">
      {items.map((item) => (
        <section key={item.id} id={item.id}>
          <Plate item={item} frame="aspect-[4/5]" sizes="(min-width: 1024px) 46vw, 100vw" />
          <p className="t-note mt-8 text-walnut">{item.line}</p>
          <h2 className="t-h2 mt-3">{item.title}</h2>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <p className="max-w-sm text-charcoal/80">{item.text}</p>
            <Link
              href={item.href}
              className="link-line"
              aria-label={`Explore Collection: ${item.title}`}
            >
              Explore Collection
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
}

export default function CollectionsPage() {
  const c = byId;

  return (
    <>
      <JsonLd
        data={pageSchema({
          ...page,
          type: "CollectionPage",
          items: collections.map((item) => ({ name: item.title, description: item.text, path: item.href })),
        })}
      />
      {/* ---------------------------------------------------------- Hero */}
      <section className="pb-[clamp(3.5rem,7vw,7rem)] pt-32 lg:pt-44">
        <div className="wrap">
          <Lines as="h1" className="t-title" lines={["The", "Collections"]} delay={0.15} />
          <div className="mt-10 grid gap-y-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-10" data-fade data-delay={0.8}>
            <p className="t-lead max-w-[30ch] lg:col-span-5">
              Nine chapters of one wardrobe, from the two-piece suit to the wedding sherwani. Each
              individually crafted in Chennai.
            </p>
            <nav aria-label="Collections on this page" className="lg:col-span-6 lg:col-start-7">
              <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
                {collections.map((item) => (
                  <li key={item.id} className="border-t border-espresso/15">
                    <a
                      href={`#${item.id}`}
                      className="block py-3 font-display text-[1.2rem] leading-snug transition-colors hover:text-walnut"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- 1. Classic Suits (wide) */}
      <section id={c["classic-suits"].id} className="wrap grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
        <Plate
          item={c["classic-suits"]}
          frame="aspect-[5/4]"
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="lg:col-span-8"
          preload
        />
        <Words item={c["classic-suits"]} className="lg:col-span-4 lg:pb-4" />
      </section>

      {/* ------------------------------ 2. Bespoke Suits (words left, tall) */}
      <section
        id={c["bespoke-suits"].id}
        className="wrap mt-[clamp(5rem,11vw,11rem)] grid gap-y-8 lg:grid-cols-12 lg:gap-x-10"
      >
        <Words item={c["bespoke-suits"]} className="order-2 lg:order-1 lg:col-span-4 lg:col-start-2 lg:pt-24" />
        <Plate
          item={c["bespoke-suits"]}
          frame="aspect-[4/5]"
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7"
        />
      </section>

      {/* ----------------------------------------- 3. Blazers (inset plate) */}
      <section
        id={c.blazers.id}
        className="wrap mt-[clamp(5rem,11vw,11rem)] grid gap-y-8 lg:grid-cols-12 lg:items-center lg:gap-x-10"
      >
        <Plate
          item={c.blazers}
          frame="aspect-[3/4]"
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="lg:col-span-5 lg:col-start-2"
        />
        <Words item={c.blazers} className="lg:col-span-4 lg:col-start-8" />
      </section>

      {/* -------------------------------------- 4. Wedding Collection (band) */}
      <section
        id={c.wedding.id}
        className="mt-[clamp(5rem,11vw,11rem)] grid bg-espresso text-ivory lg:grid-cols-2"
      >
        <Plate item={c.wedding} frame="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[46rem]" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div className="flex items-center px-(--gutter) py-20 lg:px-[7vw]">
          <Words item={c.wedding} light />
        </div>
      </section>

      {/* ---------------------------- 5 and 6. Sherwanis and Bandhgalas (pair) */}
      <div className="mt-[clamp(5rem,11vw,11rem)]">
        <Pair items={[c.sherwanis, c.bandhgalas]} />
      </div>

      {/* --------------------------------------- 7. Formal Wear (tall right) */}
      <section
        id={c["formal-wear"].id}
        className="wrap mt-[clamp(5rem,11vw,11rem)] grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10"
      >
        <Words item={c["formal-wear"]} className="order-2 lg:order-1 lg:col-span-4 lg:pb-6" />
        <Plate
          item={c["formal-wear"]}
          frame="aspect-[4/5]"
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6"
        />
      </section>

      {/* ------------------- 8 and 9. Shirts and Trousers, Premium Essentials */}
      <div className="sec mt-[clamp(5rem,11vw,11rem)] bg-champagne/40">
        <Pair items={[c["shirts-trousers"], c["premium-essentials"]]} />
      </div>

      <ConsultationBand
        image="ivoryGarden03"
        alt="A man in an ivory suit standing on a lawn before a tall arched window"
        position="50% 40%"
        tone="espresso"
        lines={["Not sure where", "to begin?"]}
        text="Tell us the occasion. We will suggest the collection, the cloth and the cut."
      />
    </>
  );
}
