"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { KineticText } from "@/components/ui/KineticLink";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import ContactHub from "@/components/sections/ContactHub";

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const { contact, footer } = profile;

  const lastLine = contact.heading[1];

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 overflow-hidden border-t border-line pt-16 pb-0 sm:pt-20 lg:pt-28"
    >
      <div className="shell relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-24">
          {/* Left — pitch */}
          <div className="min-w-0">
            <Reveal y={12} className="mb-5 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {contact.label}
              </span>
            </Reveal>

            <RevealHeading
              as="h2"
              id="contact-heading"
              lines={[
                contact.heading[0],
                <>
                  {lastLine.slice(0, -1)}
                  <span className="text-accent">.</span>
                </>,
              ]}
              className="max-w-full break-words font-display text-[clamp(1.9rem,5.2vw,4.2rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
            />

            <Reveal
              y={18}
              delay={0.06}
              className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-muted sm:text-base"
            >
              <p>{contact.note}</p>
            </Reveal>

            <Reveal
              y={18}
              delay={0.1}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted"
            >
              <span className="inline-flex items-center gap-2.5">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {profile.availability}
              </span>
              <span>{profile.location.label}</span>
            </Reveal>
          </div>

          {/* Right — direct contact hub */}
          <div className="min-w-0 lg:pt-2">
            <Reveal y={22}>
              <ContactHub />
            </Reveal>
          </div>
        </div>
      </div>

      {/* Monumental edge-to-edge SVG wordmark — always fits any viewport */}
      <div
        className="relative z-10 mt-16 select-none sm:mt-20 lg:mt-28"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 135"
          className="block h-auto w-full"
          role="presentation"
          focusable="false"
        >
          <text
            x="600"
            y="116"
            textAnchor="middle"
            textLength="1160"
            lengthAdjust="spacingAndGlyphs"
            className="fill-fg font-display"
            style={{
              fontSize: "132px",
              fontWeight: 800,
              letterSpacing: "-0.035em",
            }}
          >
            {footer.wordmark}
          </text>
        </svg>
      </div>

      <div className="shell relative z-10">
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 pb-10 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group inline-flex cursor-pointer items-center gap-2 text-left hover:text-fg"
          >
            <KineticText className="text-[11px] uppercase tracking-[0.16em]">
              {footer.backToTop}
            </KineticText>
            <ArrowUp
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
