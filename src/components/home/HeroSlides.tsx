"use client";

import { useEffect, useState } from "react";
import { Photo } from "@/components/ui/Photo";
import type { ImageKey } from "@/lib/images.generated";

const slides: Array<{ name: ImageKey; alt: string; caption: string; position: string }> = [
  {
    name: "suitCheck01",
    alt: "A man in a rose-brown checked suit and tinted sunglasses standing beside a dark horse on a beach",
    caption: "The checked suit",
    position: "50% 20%",
  },
  {
    name: "nehru02",
    alt: "A man in a pale blue brocade half-jacket over an ivory kurta, seated before a marble staircase",
    caption: "Brocade half-jacket and kurta",
    position: "50% 40%",
  },
  {
    name: "champagne01",
    alt: "A groom in a champagne brocade sherwani, silk safa and draped stole beneath a crystal chandelier",
    caption: "Champagne brocade sherwani",
    position: "50% 28%",
  },
];

const INTERVAL = 6500;

/** The photograph side of the home hero: three looks that cross-fade slowly. */
export function HeroSlides() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    setCanPlay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!canPlay || !playing) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [canPlay, playing]);

  return (
    <>
      <div className="hero-panel absolute inset-y-0 right-0 w-full lg:w-[56%]">
        {slides.map((slide, index) => (
          <div
            key={slide.name}
            className="hero-slide absolute inset-0"
            data-active={index === active}
            aria-hidden={index !== active}
          >
            <Photo
              fill
              name={slide.name}
              alt={slide.alt}
              sizes="(min-width: 1024px) 56vw, 100vw"
              quality={85}
              preload={index === 0}
              position={slide.position}
              className="bg-espresso"
            />
          </div>
        ))}
        {/* Shade for legibility: the whole frame on small screens, the edges on large ones. */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/55 to-espresso/25 lg:hidden" />
        <div aria-hidden className="absolute -inset-y-px -left-0.5 hidden w-[42%] bg-linear-to-r from-espresso from-4% to-transparent lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-3/5 bg-linear-to-t from-espresso/90 via-espresso/35 to-transparent lg:block" />
        {/* Keeps the header readable over bright photographs. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-espresso/85 via-espresso/45 to-transparent lg:h-56" />
      </div>

      <div className="absolute bottom-9 right-(--gutter) z-20 hidden text-right lg:bottom-12 lg:block">
        <p className="t-note text-ivory/90" aria-live="polite">
          {slides[active].caption}
        </p>
        <div className="mt-4 flex items-center justify-end gap-5">
          {canPlay ? (
            <button
              type="button"
              className="t-label text-ivory/60 transition-colors hover:text-ivory"
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? "Pause" : "Play"}
            </button>
          ) : null}
          <ul className="flex gap-2">
            {slides.map((slide, index) => (
              <li key={slide.name}>
                <button
                  type="button"
                  aria-label={`Show look ${index + 1}: ${slide.caption}`}
                  aria-current={index === active}
                  onClick={() => {
                    setActive(index);
                    setPlaying(false);
                  }}
                  className="group flex h-8 items-center"
                >
                  <span
                    className={`block h-px w-9 transition-colors duration-500 ${
                      index === active ? "bg-ivory" : "bg-ivory/30 group-hover:bg-ivory/70"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
