"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "@/lib/content";

/** Client reviews, one at a time. The reader turns the page; nothing auto-plays. */
export function Reviews() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  const go = (step: number) => setIndex((value) => (value + step + reviews.length) % reviews.length);

  return (
    <div>
      <div className="min-h-[19rem] sm:min-h-[15rem] lg:min-h-[17rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={review.name}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote className="font-display text-[clamp(1.7rem,3vw,2.8rem)] leading-[1.18] tracking-[-0.01em] text-espresso">
              “{review.text}”
            </blockquote>
            <figcaption className="t-label mt-8 text-walnut">{review.name}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center gap-6 border-t border-espresso/15 pt-6">
        <p className="font-display text-xl tabular-nums text-walnut">
          {index + 1} <span className="text-espresso/35">/ {reviews.length}</span>
        </p>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="flex size-12 items-center justify-center border border-espresso/25 text-espresso transition-colors duration-500 hover:bg-espresso hover:text-ivory"
          >
            <ChevronLeft size={18} strokeWidth={1.25} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className="flex size-12 items-center justify-center border border-espresso/25 text-espresso transition-colors duration-500 hover:bg-espresso hover:text-ivory"
          >
            <ChevronRight size={18} strokeWidth={1.25} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
