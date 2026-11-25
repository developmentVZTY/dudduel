"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";
import type { BespokeStep } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The six stages of a commission, set against a tailor's tape. The tape is
 * marked off in gold as the reader moves down the page.
 */
export function Timeline({ steps }: { steps: BespokeStep[] }) {
  const root = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          fill.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 62%",
              end: "bottom 62%",
              scrub: 0.4,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative">
      {/* The tape: a rule with graduations, and its gold counterpart on top. */}
      <span aria-hidden className="tape absolute inset-y-0 left-0 text-espresso/30 lg:left-1/2" />
      <span
        ref={fill}
        aria-hidden
        className="tape absolute inset-y-0 left-0 origin-top text-gold lg:left-1/2"
        style={{ transform: "scaleY(0)" }}
      />

      {steps.map((step, index) => {
        const flip = index % 2 === 1;
        return (
          <li
            key={step.number}
            className="relative grid gap-y-8 pb-24 pl-10 last:pb-0 sm:pl-14 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:pb-40 lg:pl-0"
          >
            <div className={cn("lg:col-span-5", flip ? "lg:order-2 lg:col-start-8" : "lg:col-start-1")}>
              <Photo
                name={step.image}
                alt={step.alt}
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="aspect-[4/5]"
                position={step.position}
                unveil
              />
            </div>

            <div
              className={cn(
                "lg:col-span-4",
                flip ? "lg:order-1 lg:col-start-2" : "lg:col-start-8",
              )}
            >
              <p className="font-display text-[clamp(3.5rem,6vw,5.5rem)] font-light leading-none text-gold">
                {step.number}
              </p>
              <h3 className="t-h2 mt-4">{step.title}</h3>
              <p className="t-note mt-4 text-walnut">{step.summary}</p>
              <p className="mt-5 max-w-sm text-charcoal/80">{step.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
