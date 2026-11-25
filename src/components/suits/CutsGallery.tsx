"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/lib/images.generated";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Cut = {
  id: string;
  title: string;
  text: string;
  image: ImageKey;
  alt: string;
  position?: string;
};

/**
 * The house cuts, shown as a row of plates. By default the row scrolls
 * sideways under the finger. On large screens with motion allowed, the section
 * pins and the page's vertical scroll carries the row across instead.
 */
export function CutsGallery({ cuts }: { cuts: Cut[] }) {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const railEl = rail.current;
        const trackEl = track.current;
        if (!section.current || !railEl || !trackEl) return;

        railEl.scrollLeft = 0;
        railEl.style.overflowX = "hidden";
        const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);

        gsap.to(trackEl, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });

        return () => {
          railEl.style.overflowX = "";
        };
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      aria-labelledby="cuts-title"
      className="flex flex-col justify-center overflow-hidden bg-ivory py-20 lg:h-svh lg:min-h-[44rem] lg:py-0 lg:pt-[5.25rem]"
    >
      <div className="wrap flex items-end justify-between gap-8">
        <h2 id="cuts-title" className="t-h2">
          The cuts
        </h2>
        <p className="t-note hidden text-walnut sm:block">Six ways to wear a jacket</p>
      </div>

      <div
        ref={rail}
        className="rail mt-8 lg:mt-10"
        tabIndex={0}
        role="region"
        aria-label="The cuts. Scroll sideways for more."
      >
        <ul ref={track} className="flex w-max gap-5 px-(--gutter) lg:gap-10">
          {cuts.map((cut) => (
            <li
              key={cut.id}
              id={cut.id}
              className="w-[76vw] shrink-0 scroll-mt-28 sm:w-[44vw] lg:w-[calc(46svh*0.78)]"
            >
              <Photo
                name={cut.image}
                alt={cut.alt}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 76vw"
                className="aspect-[39/50] lg:aspect-auto lg:h-[46svh]"
                position={cut.position}
              />
              <h3 className="t-h3 mt-5">{cut.title}</h3>
              <p className="mt-2 text-charcoal/75">{cut.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap mt-8 hidden lg:block" aria-hidden>
        <span className="block h-px w-full bg-espresso/15">
          <span ref={bar} className="block h-px w-full origin-left scale-x-0 bg-espresso" />
        </span>
      </div>
    </section>
  );
}
