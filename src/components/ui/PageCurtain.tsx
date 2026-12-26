"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/** 0.15s reveal + 0.11s hold, then a 0.28s lift = 0.54s total. */
const HOLD_MS = 260;

/**
 * Snappy 0.54s entrance curtain. The wordmark slides up from inside a tight
 * clip box (0.15s), holds briefly, then the panel lifts away (0.28s). It is
 * mounted in the persistent root layout, so it plays once on initial entry
 * and never re-runs or blocks client-side navigation back to "/". Skips
 * entirely for reduced motion and unmounts from the DOM as soon as the exit
 * completes.
 */
export default function PageCurtain() {
  const reduce = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setTimeout(() => setVisible(false), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && !reduce ? (
        <motion.div
          key="page-curtain"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
          initial={false}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.28, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="overflow-hidden px-6 py-3 leading-[1.2]">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="-mr-[0.42em] font-mono text-[11px] font-medium uppercase leading-[1.2] tracking-[0.42em] text-fg sm:text-xs"
            >
              Rahi Rahman<span className="text-accent">.</span>
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
