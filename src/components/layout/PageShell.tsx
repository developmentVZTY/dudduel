"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { PageMotion } from "./PageMotion";

const CUT = [0.76, 0, 0.24, 1] as const;

let firstLoad = true;

/**
 * Wraps each page. On navigation an espresso curtain lifts off the new page;
 * the first load is left to the page's own opening sequence.
 */
export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <Page key={pathname}>{children}</Page>
    </MotionConfig>
  );
}

function Page({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [arrivedByLink] = useState(() => !firstLoad);
  const curtain = arrivedByLink && !reduced;

  useEffect(() => {
    firstLoad = false;
  }, []);

  return (
    <>
      {curtain ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[60] origin-top bg-espresso"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.95, ease: CUT, delay: 0.05 }}
        />
      ) : null}
      <motion.div
        initial={curtain ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <PageMotion lead={curtain ? 0.5 : 0.15}>{children}</PageMotion>
      </motion.div>
    </>
  );
}
