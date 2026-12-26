"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/data/profile";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Scroll-illuminated statement: each word lights up from muted low-opacity
 * slate to full foreground as it crosses the viewport, with key phrases
 * arriving in emerald.
 */
export default function ManifestoBand() {
  const { manifesto } = profile;
  const sectionRef = useRef<HTMLElement>(null);
  const { theme } = useTheme();
  const reduce = usePrefersReducedMotion();

  const words = manifesto.statement.split(/\s+/);
  const accents = new Set<string>(manifesto.accentWords);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const spans = Array.from(
      section.querySelectorAll<HTMLElement>("[data-manifesto-word]"),
    );
    if (spans.length === 0) return;

    const styles = getComputedStyle(section);
    const fg = styles.getPropertyValue("--fg").trim() || "#f4f4f5";
    const accent = styles.getPropertyValue("--accent").trim() || "#10b981";
    const muted = styles.getPropertyValue("--muted").trim() || "#8e9299";

    if (reduce) {
      spans.forEach((span) => {
        span.style.opacity = "1";
        span.style.color = span.dataset.accent === "true" ? accent : fg;
      });
      return () => {
        spans.forEach((span) => {
          span.style.opacity = "";
          span.style.color = "";
        });
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      spans.forEach((span) => {
        gsap.fromTo(
          span,
          { opacity: 0.16, color: muted },
          {
            opacity: 1,
            color: span.dataset.accent === "true" ? accent : fg,
            ease: "none",
            scrollTrigger: {
              trigger: span,
              start: "top 84%",
              end: "top 58%",
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reduce, theme]);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      aria-labelledby="manifesto-statement"
      className="relative overflow-x-clip py-24 sm:py-32 lg:py-40"
    >
      <div className="shell">
        <div className="mb-8 flex items-center justify-between gap-4 sm:mb-12">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {manifesto.label}
            </span>
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
            {manifesto.index} / Statement
          </span>
        </div>

        <p
          id="manifesto-statement"
          className="max-w-[22ch] font-display text-[clamp(1.85rem,5.2vw,4.4rem)] font-extrabold leading-[1.1] tracking-[-0.025em]"
        >
          {words.map((word, index) => {
            const clean = word.toLowerCase().replace(/[^a-z]/g, "");
            const isAccent = accents.has(clean);
            return (
              <span key={`${word}-${index}`}>
                <span
                  data-manifesto-word=""
                  data-accent={isAccent ? "true" : "false"}
                  className="inline-block opacity-20"
                  style={{ color: "var(--muted)" }}
                >
                  {word}
                </span>
                {index < words.length - 1 ? " " : null}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
