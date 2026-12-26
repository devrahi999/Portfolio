"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import HeroOrbGrab from "@/components/three/HeroOrbGrab";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.location.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{time ?? "--:--:--"}</span>;
}

export default function Hero() {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  // Hero copy glides upward subtly as the hero scrolls out.
  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy || reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(copy, {
        yPercent: -14,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-32"
    >
      <div className="shell relative z-10 flex w-full flex-1 flex-col justify-center pb-6 pt-2 md:pb-8 md:pt-4">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
          {/* Left column — copy + actions */}
          <div
            ref={copyRef}
            data-hero-copy=""
            className="relative z-10 min-w-0 will-change-transform"
          >
            <Reveal
              delay={0.45}
              y={14}
              className="mb-5 flex items-center gap-3 lg:mb-7"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-bright opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-bright" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {profile.availability}
              </span>
            </Reveal>

            <RevealHeading
              as="h1"
              id="hero-heading"
              delay={0.5}
              stagger={0.1}
              className="max-w-full break-words font-display text-[clamp(1.85rem,7.8vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
              lines={[
                profile.headline[0],
                profile.headline[1],
                <>
                  {profile.headline[2].replace(/\.$/, "")}
                  <span className="text-accent">.</span>
                </>,
              ]}
            />

            <Reveal
              delay={0.78}
              y={18}
              className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted sm:text-base lg:mt-6"
            >
              <p>{profile.bio}</p>
            </Reveal>

            <Reveal
              delay={0.9}
              y={18}
              className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4 lg:mt-8"
            >
              <MagneticButton
                href="/#work"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo("#work");
                }}
              >
                Explore Work
                <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
              </MagneticButton>
              <CopyEmailButton />
            </Reveal>
          </div>

          {/* Right column — grab zone aligned with the persistent 3D companion */}
          <div className="relative z-0 mx-auto mt-8 aspect-square w-full max-w-[240px] sm:max-w-[320px] lg:mx-0 lg:mt-0 lg:max-w-none lg:justify-self-end">
            <HeroOrbGrab />
          </div>
        </div>
      </div>

      {/* Hero bottom bar */}
      <div className="shell relative z-10 flex items-center justify-between gap-4 pb-8 pt-1 md:pb-10">
        <button
          type="button"
          onClick={() => scrollTo("#work")}
          className="group inline-flex cursor-pointer items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted hover:text-fg"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-surface">
            <ArrowDown
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"
              className="animate-scroll-nudge"
            />
          </span>
          <span className="hidden sm:inline">Scroll to explore</span>
          <span className="sm:hidden">Scroll</span>
        </button>

        <p className="text-right font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
          {profile.location.label}
          <span className="mx-2 text-muted/50">·</span>
          <LocalClock />
        </p>
      </div>
    </section>
  );
}
