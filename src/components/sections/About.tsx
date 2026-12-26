"use client";

import { profile } from "@/data/profile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import HangingIdCard from "@/components/ui/HangingIdCard";
import WorkspaceCard from "@/components/ui/WorkspaceCard";

export default function About() {
  const { about } = profile;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <div className="mb-10 sm:mb-14">
          <Reveal y={12} className="mb-4 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {about.label}
            </span>
          </Reveal>
          <RevealHeading
            as="h2"
            id="about-heading"
            lines={[about.heading]}
            className="font-display text-[clamp(1.85rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
          />
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
          {/* Left: hanging ID card, bio, proof metrics */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal y={26}>
              <HangingIdCard />
            </Reveal>

            <div className="mt-12 space-y-5 text-[15px] leading-relaxed text-muted sm:text-base">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal
                  key={index}
                  as="p"
                  y={18}
                  delay={index * 0.05}
                  className="max-w-[56ch]"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal
              y={18}
              className="mt-10 grid grid-cols-3 border-t border-line pt-6"
            >
              {about.metrics.map((metric, index) => (
                <div
                  key={metric.lead}
                  className={
                    index > 0 ? "border-l border-line pl-4 sm:pl-6" : "pr-4"
                  }
                >
                  <p className="font-display text-[1.05rem] font-bold leading-tight tracking-[-0.02em] text-fg sm:text-[1.35rem] lg:text-[1.3rem] xl:text-[1.45rem]">
                    {metric.lead}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                    {metric.rest}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Right: workspace side card + How I Work, staggered downward */}
          <div className="min-w-0 lg:col-span-7 lg:pt-14 xl:pl-6">
            <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start xl:gap-10">
              <div className="mx-auto w-full max-w-[440px] xl:mx-0 xl:max-w-none">
                <WorkspaceCard />
              </div>

              <Reveal y={20} className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {about.howIWork.label}
                </p>
                <h3 className="mt-3 max-w-[16ch] font-display text-[1.7rem] font-bold leading-[1.05] tracking-[-0.02em] text-fg sm:text-[2rem]">
                  {about.howIWork.title}
                </h3>
                {about.howIWork.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-muted sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="mt-7 flex flex-wrap gap-2">
                  {about.howIWork.principles.map((principle) => (
                    <span
                      key={principle}
                      className="rounded-full bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg/80"
                    >
                      {principle}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
