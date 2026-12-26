"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";

const BASE_SPEED = 58; // px / second
const GROUPS = 4;

/**
 * Seamless horizontal tech ticker. Its speed eases upward with scroll
 * velocity, pauses off-screen, and stays static for reduced motion.
 * Only transform is animated.
 */
export default function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    if (!section || !track || !group) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let running = false;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let offset = 0;
    let boost = 0;
    let groupWidth = group.offsetWidth || 1;

    const measure = () => {
      groupWidth = group.offsetWidth || 1;
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    resizeObserver?.observe(group);

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const scrollY = window.scrollY;
      const velocity = Math.abs(scrollY - lastScrollY) / dt;
      lastScrollY = scrollY;

      // Ease the scroll-velocity boost toward its (capped) target.
      const targetBoost = Math.min(velocity * 0.22, 260);
      boost += (targetBoost - boost) * Math.min(1, dt * 5);

      offset -= (BASE_SPEED + boost) * dt;
      if (offset <= -groupWidth) offset += groupWidth;

      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      rafId = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();
      lastScrollY = window.scrollY;
      rafId = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry?.isIntersecting) start();
              else stop();
            },
            { threshold: 0.01 },
          )
        : null;

    if (observer) observer.observe(section);
    else start();

    return () => {
      stop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      track.style.transform = "";
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Technology stack"
      className="relative overflow-hidden border-y border-line bg-surface"
    >
      <p className="sr-only">{profile.marquee.join(", ")}</p>
      <div className="flex h-[60px] items-center sm:h-[68px]">
        <div
          ref={trackRef}
          aria-hidden="true"
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: GROUPS }).map((_, groupIndex) => (
            <div
              key={groupIndex}
              ref={groupIndex === 0 ? groupRef : undefined}
              className="flex shrink-0 items-center"
            >
              {profile.marquee.map((item) => (
                <span key={`${groupIndex}-${item}`} className="flex items-center">
                  <span className="px-6 font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-fg sm:px-8 sm:text-[13px]">
                    {item}
                  </span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
