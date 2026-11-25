"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenis: Lenis | null = null;

/** Freezes page scroll while an overlay (menu, lightbox) is open. */
export const scrollLock = {
  lock() {
    lenis?.stop();
    document.documentElement.classList.add("is-locked");
  },
  unlock() {
    lenis?.start();
    document.documentElement.classList.remove("is-locked");
  },
};

/**
 * Smooth wheel scrolling, driven by the same clock as GSAP so that
 * ScrollTrigger and the scroll position never disagree. Visitors who prefer
 * reduced motion keep native scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const instance = new Lenis({ lerp: 0.11, anchors: true });
    lenis = instance;

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  // A new page starts at the top, unless the link pointed at a section.
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
