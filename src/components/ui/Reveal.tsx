"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
  id?: string;
};

/**
 * Fade + lift block reveal driven by GSAP ScrollTrigger (transform and
 * opacity only). Runs once per element.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  as: Tag = "div",
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, y]);

  return (
    <Tag
      ref={ref as never}
      id={id}
      data-reveal=""
      className={cn("will-change-transform", className)}
      style={{ opacity: 0, transform: `translate3d(0, ${y}px, 0)` }}
    >
      {children}
    </Tag>
  );
}

type RevealHeadingProps = {
  lines: readonly ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  id?: string;
};

/**
 * Masked line-by-line heading reveal: each line sits inside an
 * overflow-hidden mask and slides up from translateY(105%) to 0 with
 * power4.out, staggered.
 */
export function RevealHeading({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  id,
}: RevealHeadingProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-reveal-line]");
    if (!items.length) return;

    if (prefersReducedMotion()) {
      items.forEach((item) => {
        item.style.transform = "none";
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { yPercent: 105, y: 0 },
        {
          yPercent: 0,
          y: 0,
          duration: 1,
          delay,
          stagger,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, stagger]);

  return (
    <Tag ref={ref as never} id={id} className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          className={cn(
            "block overflow-hidden pb-[0.09em] -mb-[0.09em]",
            lineClassName,
          )}
        >
          <span
            data-reveal-line=""
            className="block will-change-transform"
            style={{ transform: "translate3d(0, 105%, 0)" }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
