"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Four-phase engineering process with a GSAP scroll-scrubbed emerald rail
 * that fills as each milestone passes.
 */
export default function ProcessTimeline() {
  const processCopy = profile.process;
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    const items = Array.from(
      list.querySelectorAll<HTMLElement>("[data-process-step]"),
    );

    if (reduce) {
      fill.style.transform = "scaleY(1)";
      items.forEach((item) => item.classList.add("is-active"));
      return () => {
        fill.style.transform = "";
        items.forEach((item) => item.classList.remove("is-active"));
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.8,
          },
        },
      );

      items.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 68%",
          end: "bottom 68%",
          toggleClass: { targets: item, className: "is-active" },
        });
      });
    }, list);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          {/* Sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal y={12} className="mb-4 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {processCopy.label}
              </span>
            </Reveal>
            <RevealHeading
              as="h2"
              id="process-heading"
              lines={[processCopy.heading[0], processCopy.heading[1]]}
              className="max-w-full break-words font-display text-[clamp(1.85rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
            />
            <Reveal
              as="p"
              y={16}
              delay={0.06}
              className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-muted sm:text-base"
            >
              {processCopy.intro}
            </Reveal>
            <Reveal
              y={16}
              delay={0.1}
              className="mt-8 hidden items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted lg:flex"
            >
              <span className="h-px w-10 bg-line" />
              {String(processCopy.steps.length).padStart(2, "0")} Phases
            </Reveal>
          </div>

          {/* Timeline rail + steps */}
          <ol ref={listRef} className="relative m-0 list-none p-0 pl-10 md:pl-12">
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[5.5px] top-2 w-px bg-line"
            />
            <span
              ref={fillRef}
              data-process-fill=""
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-[2px] origin-top bg-accent will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />

            {processCopy.steps.map((step) => (
              <li
                key={step.index}
                data-process-step=""
                className="process-step relative pb-12 last:pb-0"
              >
                <span
                  data-step-dot=""
                  aria-hidden="true"
                  className="absolute -left-10 top-[7px] h-3 w-3 rounded-full border-2 border-line bg-bg transition-[background-color,border-color,box-shadow] duration-500 md:-left-12"
                />
                <div className="border-t border-line pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="font-mono text-[12px] tracking-[0.1em] text-accent">
                      {step.index}
                    </span>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                      Phase {step.index.replace(".", "")}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[clamp(1.45rem,3vw,2rem)] font-bold leading-[1.08] tracking-[-0.02em] text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[54ch] text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                    {step.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
                    {step.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 rounded-lg bg-surface px-3 py-2.5 text-[12.5px] leading-snug text-fg/85"
                      >
                        <Check
                          size={13}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
