"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { darkHeroRoutes, mainNav, site, whatsappLink } from "@/lib/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { scrollLock } from "./SmoothScroll";

const CUT = [0.76, 0, 0.24, 1] as const;
const LUXE = [0.22, 1, 0.36, 1] as const;

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the page changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    scrollLock.lock();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      scrollLock.unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overDarkHero = darkHeroRoutes.includes(pathname) && !scrolled;
  const ivoryText = open || overDarkHero;
  const solid = scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-500",
          solid ? "border-espresso/10 bg-ivory" : "border-transparent bg-transparent",
          ivoryText ? "text-ivory" : "text-espresso",
        )}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
          <Link href="/" aria-label="Dudduel Co., home" className="shrink-0">
            <Wordmark className="text-[1.2rem] sm:text-[1.35rem] lg:text-[1.5rem]" />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-7 2xl:gap-10">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                    className="nav-link t-label whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/contact#appointment"
              className={cn(
                "btn hidden min-h-[2.75rem] px-6 sm:inline-flex",
                ivoryText ? "btn-line-light" : "btn-line-dark",
              )}
            >
              Book an Appointment
            </Link>
            <button
              ref={toggle}
              type="button"
              className="t-label -mr-2 flex h-11 items-center gap-3 px-2 xl:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-[9px] w-6">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ease-luxe",
                    open && "translate-y-[4px] rotate-[20deg]",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ease-luxe",
                    open && "-translate-y-[4px] -rotate-[20deg]",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto bg-espresso text-ivory xl:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: CUT }}
          >
            <div className="wrap flex min-h-full flex-col pb-10 pt-28 lg:pt-36">
              <nav aria-label="Menu">
                <ul>
                  {mainNav.map((item, index) => (
                    <li key={item.href} className="overflow-hidden border-b border-ivory/12">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.9, ease: LUXE, delay: 0.28 + index * 0.055 }}
                      >
                        <Link
                          href={item.href}
                          aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                          className={cn(
                            "block py-3 font-display text-[2.2rem] leading-[1.15] transition-colors duration-300 hover:text-champagne sm:text-[2.9rem]",
                            isCurrent(pathname, item.href) && "italic text-champagne",
                          )}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="mt-auto grid gap-8 pt-12 sm:grid-cols-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.75 }}
              >
                <div className="space-y-2">
                  <Link href="/collections/suits-blazers" className="t-note block hover:text-champagne">
                    Suits and blazers
                  </Link>
                  <Link
                    href="/collections/wedding-indian-couture"
                    className="t-note block hover:text-champagne"
                  >
                    Wedding and Indian couture
                  </Link>
                </div>
                <div className="space-y-4 text-ivory/75">
                  <p>
                    {site.address.street}, {site.address.landmark}, {site.address.city}{" "}
                    {site.address.postalCode}
                  </p>
                  <p className="flex flex-wrap gap-x-6 gap-y-2 text-ivory">
                    <a href={site.phoneHref} className="link-text">
                      {site.phone}
                    </a>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-text">
                      WhatsApp
                    </a>
                  </p>
                  <Link href="/contact#appointment" className="btn btn-ivory mt-2 w-full sm:hidden">
                    Book an Appointment
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
