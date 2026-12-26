"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Per-route entrance: a short fade + lift after navigation. Transform and
 * opacity only, and the whole thing is skipped for reduced motion. The
 * wrapper stays above the fixed 3D stage layer (z-10) at all times.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = usePrefersReducedMotion();

  if (reduce) {
    return <div className="relative z-20">{children}</div>;
  }

  return (
    <motion.div
      className="relative z-20"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
