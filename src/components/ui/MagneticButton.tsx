"use client";

import Link from "next/link";
import {
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  wrapperClassName?: string;
  strength?: number;
  ariaLabel?: string;
  onClick?: (
    event: MouseEvent<HTMLAnchorElement> | MouseEvent<HTMLButtonElement>,
  ) => void;
};

const SPRING = { stiffness: 260, damping: 18, mass: 0.4 };

/**
 * Primary emerald CTA with a subtle magnetic pull toward the cursor on
 * desktop. Only transform is animated, via spring physics.
 */
export default function MagneticButton({
  children,
  href,
  type = "button",
  disabled = false,
  className,
  wrapperClassName,
  strength = 0.28,
  ariaLabel,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, dx * strength)));
    rawY.set(Math.max(-8, Math.min(8, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const interactiveClasses = cn(
    "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent hover:bg-accent-bright disabled:cursor-not-allowed disabled:opacity-60",
    className,
  );

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("relative inline-flex", wrapperClassName)}
    >
      {href ? (
        <Link
          href={href}
          scroll={false}
          aria-label={ariaLabel}
          onClick={onClick as ((event: MouseEvent<HTMLAnchorElement>) => void) | undefined}
          className={interactiveClasses}
        >
          {children}
        </Link>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={onClick as ((event: MouseEvent<HTMLButtonElement>) => void) | undefined}
          className={interactiveClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
