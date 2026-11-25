"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { scrollLock } from "@/components/layout/SmoothScroll";
import { cn } from "@/lib/cn";
import { images } from "@/lib/images.generated";
import { journalCategories, type JournalCategory, type JournalEntry } from "@/lib/journal";

const LUXE = [0.22, 1, 0.36, 1] as const;

/** Crops cycle through these ratios so the columns never line up into a grid. */
const FRAMES = ["aspect-[2/3]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[5/7]", "aspect-square", "aspect-[2/3]", "aspect-[5/6]"];

type Filter = "all" | JournalCategory;

export function Gallery({ entries }: { entries: JournalEntry[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? entries : entries.filter((entry) => entry.category === filter)),
    [entries, filter],
  );

  const counts = useMemo(() => {
    const tally: Record<string, number> = { all: entries.length };
    for (const entry of entries) tally[entry.category] = (tally[entry.category] ?? 0) + 1;
    return tally;
  }, [entries]);

  return (
    <>
      <div className="sticky top-[4.5rem] z-30 -mx-(--gutter) border-y border-espresso/12 bg-ivory lg:top-[5.25rem]">
        <div className="rail px-(--gutter)" role="group" aria-label="Filter the lookbook">
          <ul className="flex w-max items-center gap-8 lg:gap-11">
            {[{ id: "all", label: "All" } as const, ...journalCategories].map((category) => (
              <li key={category.id}>
                <button
                  type="button"
                  aria-pressed={filter === category.id}
                  onClick={() => setFilter(category.id)}
                  className={cn(
                    "t-label relative flex h-14 items-center gap-2 whitespace-nowrap transition-colors duration-300",
                    filter === category.id ? "text-espresso" : "text-espresso/50 hover:text-espresso",
                  )}
                >
                  {category.label}
                  <span className="font-display text-[0.95rem] normal-case italic tracking-normal text-walnut/80">
                    {counts[category.id] ?? 0}
                  </span>
                  {filter === category.id ? (
                    <motion.span
                      layoutId="journal-filter"
                      className="absolute inset-x-0 -bottom-px h-px bg-espresso"
                      transition={{ duration: 0.6, ease: LUXE }}
                    />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          className="mt-8 columns-2 gap-3 sm:gap-4 lg:mt-12 lg:columns-3 lg:gap-6 2xl:columns-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {visible.map((entry, index) => {
            const image = images[entry.image];
            return (
              <motion.li
                key={entry.image}
                className="mb-3 break-inside-avoid sm:mb-4 lg:mb-6"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: LUXE, delay: Math.min(index, 11) * 0.045 }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(index)}
                  className="zoom group block w-full text-left"
                  aria-label={`Open photograph: ${entry.caption}`}
                >
                  <span className={cn("relative block overflow-hidden bg-champagne/25", FRAMES[index % FRAMES.length])}>
                    <Image
                      src={image.src}
                      alt={entry.alt}
                      fill
                      sizes="(min-width: 1536px) 23vw, (min-width: 1024px) 31vw, 48vw"
                      placeholder="blur"
                      blurDataURL={image.blur}
                      className="photo-img object-cover"
                      style={entry.position ? { objectPosition: entry.position } : undefined}
                    />
                  </span>
                  <span className="t-note mt-2.5 block text-[1rem] text-walnut transition-colors duration-300 group-hover:text-espresso">
                    {entry.caption}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </motion.ul>
      </AnimatePresence>

      <AnimatePresence>
        {open !== null && visible[open] ? (
          <Lightbox entries={visible} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Lightbox({
  entries,
  index,
  onChange,
  onClose,
}: {
  entries: JournalEntry[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const entry = entries[index];
  const image = images[entry.image];
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  const step = useCallback(
    (direction: number) => onChange((index + direction + entries.length) % entries.length),
    [entries.length, index, onChange],
  );

  // Lock the page, take focus, and hand it back to where it came from on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    scrollLock.lock();
    closeButton.current?.focus();
    return () => {
      scrollLock.unlock();
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "Tab" && dialog.current) {
        const focusable = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${index + 1} of ${entries.length}: ${entry.caption}`}
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex flex-col bg-espresso text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="flex items-center justify-between px-(--gutter) py-5">
        <p className="font-display text-xl tabular-nums">
          {index + 1} <span className="text-ivory/40">/ {entries.length}</span>
        </p>
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          className="t-label flex h-11 items-center gap-3 text-ivory/80 transition-colors hover:text-ivory"
        >
          Close
          <X size={18} strokeWidth={1.25} aria-hidden />
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={onClose}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={entry.image}
            className="absolute inset-x-(--gutter) inset-y-0 lg:inset-x-28"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: LUXE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) step(1);
              else if (info.offset.x > 70) step(-1);
            }}
          >
            <Image
              src={image.src}
              alt={entry.alt}
              fill
              sizes="100vw"
              quality={85}
              placeholder="blur"
              blurDataURL={image.blur}
              className="pointer-events-none select-none object-contain"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          aria-label="Previous photograph"
          onClick={(event) => {
            event.stopPropagation();
            step(-1);
          }}
          className="absolute left-3 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center border border-ivory/25 text-ivory transition-colors duration-500 hover:bg-ivory hover:text-espresso sm:flex lg:left-8"
        >
          <ChevronLeft size={20} strokeWidth={1.25} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next photograph"
          onClick={(event) => {
            event.stopPropagation();
            step(1);
          }}
          className="absolute right-3 top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center border border-ivory/25 text-ivory transition-colors duration-500 hover:bg-ivory hover:text-espresso sm:flex lg:right-8"
        >
          <ChevronRight size={20} strokeWidth={1.25} aria-hidden />
        </button>
      </div>

      <div className="flex items-end justify-between gap-6 px-(--gutter) py-6">
        <p className="t-note text-[1.2rem] text-ivory/90" aria-live="polite">
          {entry.caption}
        </p>
        <div className="flex shrink-0 gap-2 sm:hidden">
          <button
            type="button"
            aria-label="Previous photograph"
            onClick={() => step(-1)}
            className="flex size-11 items-center justify-center border border-ivory/25"
          >
            <ChevronLeft size={18} strokeWidth={1.25} aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next photograph"
            onClick={() => step(1)}
            className="flex size-11 items-center justify-center border border-ivory/25"
          >
            <ChevronRight size={18} strokeWidth={1.25} aria-hidden />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
