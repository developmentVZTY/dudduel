"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

declare global {
  interface Window {
    __ddReady?: boolean;
  }
}

/**
 * Wires up the page's scroll choreography from data attributes, so pages
 * themselves stay server-rendered:
 *
 *   data-lines     headline lines rise from behind a mask
 *   data-unveil    a photograph is revealed from the bottom
 *   data-fade      supporting copy settles in
 *   data-parallax  a photograph drifts against the scroll
 *
 * `lead` is extra delay for whatever is on screen at load, used to let the
 * page-transition curtain clear first.
 */
export function PageMotion({ children, lead = 0 }: { children: ReactNode; lead?: number }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      window.__ddReady = true;
      // Absent for reduced motion, or if the head script's failsafe has fired.
      if (!document.documentElement.hasAttribute("data-anim")) return;

      const fold = window.innerHeight;
      const delayFor = (el: HTMLElement) =>
        Number(el.dataset.delay ?? 0) + (el.getBoundingClientRect().top < fold ? lead : 0);

      gsap.utils.toArray<HTMLElement>("[data-lines]", root).forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".line-inner"),
          { yPercent: 108, y: 0 },
          {
            yPercent: 0,
            duration: 1.3,
            ease: "expo.out",
            stagger: 0.1,
            delay: delayFor(el),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-unveil]", root).forEach((el) => {
        const shift = el.querySelector<HTMLElement>(".photo-shift");
        const timeline = gsap.timeline({
          delay: delayFor(el),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        timeline.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
          0,
        );
        if (shift) {
          timeline.fromTo(shift, { scale: 1.14 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.15);
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]", root).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            delay: delayFor(el),
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
      });

      const media = gsap.matchMedia();
      media.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });

      // Keep trigger positions honest as fonts, images and filters change the page height.
      let timer: ReturnType<typeof setTimeout>;
      let height = root.offsetHeight;
      const observer = new ResizeObserver(() => {
        if (Math.abs(root.offsetHeight - height) < 2) return;
        height = root.offsetHeight;
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      observer.observe(root);

      return () => {
        clearTimeout(timer);
        observer.disconnect();
        media.revert();
      };
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
