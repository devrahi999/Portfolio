"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/data/profile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export default function Capabilities() {
  const { capabilitiesSection, capabilities } = profile;
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const columns = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-capability]"),
    );
    const bars = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-capability-bar]"),
    );
    if (columns.length === 0) return;

    if (reduce) {
      columns.forEach((col) => {
        col.style.opacity = "1";
        col.style.transform = "none";
      });
      bars.forEach((bar) => {
        bar.style.transform = "scaleX(1)";
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: grid, start: "top 86%", once: true },
      });
      tl.fromTo(
        columns,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
        },
        0,
      ).fromTo(
        bars,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.inOut",
          stagger: 0.12,
        },
        0.1,
      );
    }, grid);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <div className="mb-10 sm:mb-14">
          <Reveal y={12} className="mb-4 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {capabilitiesSection.label}
            </span>
          </Reveal>
          <RevealHeading
            as="h2"
            id="capabilities-heading"
            lines={[capabilitiesSection.heading]}
            className="font-display text-[clamp(1.85rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
          />
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8"
        >
          {capabilities.map((capability) => (
            <article
              key={capability.index}
              data-capability=""
              data-reveal=""
              className="relative border-t border-line pt-6 will-change-transform"
              style={{ opacity: 0, transform: "translate3d(0, 40px, 0)" }}
            >
              <span
                aria-hidden="true"
                data-capability-bar=""
                data-reveal-line=""
                className="absolute left-0 top-[-1px] h-[2px] w-full origin-left bg-accent will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
              <span className="font-mono text-[12px] tracking-[0.1em] text-accent">
                {capability.index}
              </span>
              <h3 className="mt-4 max-w-[16ch] font-display text-[1.5rem] font-bold leading-[1.08] tracking-[-0.02em] text-fg lg:text-[1.75rem]">
                {capability.title}
              </h3>
              <p className="mt-4 max-w-[38ch] text-[14.5px] leading-relaxed text-muted">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
