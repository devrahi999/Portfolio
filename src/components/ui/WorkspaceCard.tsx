"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import ParticleRevealImage from "@/components/ui/ParticleRevealImage";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Compact editorial side card for the workspace photograph.
 * Scroll-scrubbed glide (x 60 → 0 → -30, rotate 2° → 0° → -1.5°) with an
 * inner counter-parallax photo and a mouse/touch 3D tilt micro-interaction.
 */
export default function WorkspaceCard() {
  const { workspace } = profile.about;
  const reduce = usePrefersReducedMotion();

  const figureRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const touchActive = useRef(false);

  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const springX = useSpring(rotateXValue, { stiffness: 220, damping: 22, mass: 0.6 });
  const springY = useSpring(rotateYValue, { stiffness: 220, damping: 22, mass: 0.6 });
  const rotateX = useTransform(springX, (value) => `${value.toFixed(2)}deg`);
  const rotateY = useTransform(springY, (value) => `${value.toFixed(2)}deg`);

  useEffect(() => {
    const figure = figureRef.current;
    const inner = innerRef.current;
    if (!figure || !inner || reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: figure,
            start: "top 92%",
            end: "bottom 30%",
            scrub: 1,
          },
        })
        .fromTo(
          figure,
          { x: 60, y: 26, rotate: 2 },
          { x: 0, y: 0, rotate: 0, ease: "none", duration: 1 },
        )
        .to(figure, {
          x: -30,
          y: -16,
          rotate: -1.5,
          ease: "none",
          duration: 1,
        });

      gsap.fromTo(
        inner,
        { scale: 1.14, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: figure,
            start: "top 92%",
            end: "bottom 30%",
            scrub: 1,
          },
        },
      );
    }, figure);

    return () => ctx.revert();
  }, [reduce]);

  const updateTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateYValue.set(clamp(px * 8, -4, 4));
    rotateXValue.set(clamp(-py * 8, -4, 4));
  };

  const resetTilt = () => {
    touchActive.current = false;
    rotateXValue.set(0);
    rotateYValue.set(0);
  };

  return (
    <figure ref={figureRef} className="relative m-0 min-w-0 will-change-transform">
      <motion.div
        onPointerDown={(event) => {
          if (event.pointerType === "touch") {
            touchActive.current = true;
            updateTilt(event);
          }
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "touch" && !touchActive.current) return;
          updateTilt(event);
        }}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 1100 }}
        className="relative rounded-2xl will-change-transform"
      >
        <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_44px_-30px_rgba(0,0,0,0.55)]">
          {/* Top metadata strip */}
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <span className="font-mono text-[9.5px] uppercase leading-none tracking-[0.18em] text-muted sm:text-[10px]">
              {workspace.caption}
            </span>
            <span className="flex items-center gap-2 font-mono text-[9.5px] uppercase leading-none tracking-[0.18em] text-accent sm:text-[10px]">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {workspace.status}
            </span>
          </div>

          {/* Counter-parallax photo */}
          <div className="relative aspect-[4/3] overflow-hidden bg-bg">
            <div
              ref={innerRef}
              className="absolute inset-[-9%] will-change-transform"
            >
              <ParticleRevealImage
                src={workspace.src}
                alt={workspace.alt}
                sizes="(max-width: 1023px) 92vw, (max-width: 1279px) 46vw, 32vw"
              />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
            />
          </div>
        </div>
      </motion.div>
    </figure>
  );
}
