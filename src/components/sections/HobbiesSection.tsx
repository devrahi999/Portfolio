"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile, type Hobby } from "@/data/profile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

const SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.7,
};

/* ------------------------------------------------------------------ */
/*  Bespoke line-art motifs                                            */
/* ------------------------------------------------------------------ */
function EsportsMotif({
  active,
  reduce,
}: {
  active: boolean;
  reduce: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 320"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="160" cy="160" r="146" strokeWidth="1" opacity="0.24" />
      <circle cx="160" cy="160" r="108" strokeWidth="1" opacity="0.36" />
      <circle
        cx="160"
        cy="160"
        r="66"
        strokeWidth="1"
        strokeDasharray="4 7"
        opacity="0.55"
      />
      <path d="M160 8v46M160 266v46M8 160h46M266 160h46" strokeWidth="1" opacity="0.5" />
      <path
        d="M160 160 254 66"
        strokeWidth="1.5"
        opacity={active ? 0.9 : 0.45}
      />
      <motion.g
        style={{ transformOrigin: "160px 160px" }}
        animate={reduce ? undefined : { rotate: active ? 360 : 0 }}
        transition={
          active && !reduce
            ? { repeat: Infinity, ease: "linear", duration: 14 }
            : { duration: 0.6, ease: "easeOut" }
        }
      >
        <path
          d="M160 160 252 82A126 126 0 0 1 286 160Z"
          fill="currentColor"
          opacity={active ? 0.1 : 0.04}
          stroke="none"
        />
        <circle cx="252" cy="82" r="4" fill="currentColor" stroke="none" />
      </motion.g>

      {/* Signal pulse rings */}
      {[0, 1].map((ring) => (
        <motion.circle
          key={ring}
          cx="160"
          cy="160"
          r="30"
          strokeWidth="1.2"
          initial={false}
          animate={
            active && !reduce
              ? { scale: [1, 2.5], opacity: [0.5, 0] }
              : { scale: 1, opacity: 0.18 }
          }
          transition={
            active && !reduce
              ? {
                  repeat: Infinity,
                  duration: 2.8,
                  delay: ring * 1.4,
                  ease: "easeOut",
                }
              : { duration: 0.4 }
          }
          style={{ transformOrigin: "160px 160px" }}
        />
      ))}

      {/* Center reticle */}
      <motion.g
        animate={{ scale: active ? 1.06 : 1 }}
        transition={reduce ? { duration: 0 } : SPRING}
        style={{ transformOrigin: "160px 160px" }}
      >
        <circle cx="160" cy="160" r="22" strokeWidth="1.4" opacity="0.85" />
        <path d="M160 128v18M160 174v18M128 160h18M174 160h18" strokeWidth="1.4" />
        <circle cx="160" cy="160" r="3.5" fill="currentColor" stroke="none" />
      </motion.g>

      {/* Telemetry blips */}
      {[
        [72, 92],
        [246, 212],
        [92, 244],
        [232, 96],
      ].map(([cx, cy], index) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="2.5"
          fill="currentColor"
          stroke="none"
          animate={
            active && !reduce
              ? { opacity: [0.25, 1, 0.25] }
              : { opacity: 0.35 }
          }
          transition={
            active && !reduce
              ? {
                  repeat: Infinity,
                  duration: 2.2,
                  delay: index * 0.45,
                  ease: "easeInOut",
                }
              : { duration: 0.4 }
          }
        />
      ))}
    </svg>
  );
}

function MotionLabMotif({
  active,
  reduce,
}: {
  active: boolean;
  reduce: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M12 96h96M12 96V14"
        strokeWidth="0.8"
        opacity="0.25"
      />
      <motion.path
        d="M18 88C42 88 40 28 64 28C88 28 82 74 102 74"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={false}
        animate={{
          pathLength: active ? 1 : 0.72,
          opacity: active ? 1 : 0.55,
        }}
        transition={reduce ? { duration: 0 } : SPRING}
      />
      <motion.circle
        r="4"
        fill="currentColor"
        stroke="none"
        initial={false}
        animate={
          active && !reduce
            ? { cx: [18, 40, 64, 84, 102], cy: [88, 48, 28, 46, 74] }
            : { cx: 64, cy: 28 }
        }
        transition={
          active && !reduce
            ? { repeat: Infinity, duration: 3.2, ease: "easeInOut" }
            : { duration: 0.4 }
        }
      />
      <circle cx="18" cy="88" r="2" fill="currentColor" stroke="none" opacity="0.6" />
      <circle cx="102" cy="74" r="2" fill="currentColor" stroke="none" opacity="0.6" />
    </svg>
  );
}

function TinkeringMotif({
  active,
  reduce,
}: {
  active: boolean;
  reduce: boolean;
}) {
  const nodes = [
    [22, 28],
    [60, 18],
    [98, 36],
    [34, 66],
    [76, 62],
    [104, 90],
    [24, 98],
    [62, 100],
  ];
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M22 28 60 18 98 36 76 62 34 66 22 28M34 66 24 98 62 100 76 62M62 100 104 90 98 36M24 98 22 28"
        strokeWidth="0.8"
        opacity="0.28"
      />
      {nodes.map(([cx, cy], index) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={index % 3 === 0 ? 3 : 2}
          fill="currentColor"
          stroke="none"
          initial={false}
          animate={{
            opacity: active ? [0.35, 1, 0.35] : 0.45,
            scale: active ? [1, 1.35, 1] : 1,
          }}
          transition={
            active && !reduce
              ? {
                  repeat: Infinity,
                  duration: 2.4,
                  delay: index * 0.22,
                  ease: "easeInOut",
                }
              : { duration: 0.3 }
          }
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
      <motion.rect
        x="42"
        y="48"
        width="36"
        height="24"
        rx="5"
        strokeWidth="1.2"
        opacity="0.6"
        animate={{ opacity: active ? 1 : 0.5 }}
        transition={reduce ? { duration: 0 } : SPRING}
      />
      <motion.path
        d="M50 56l6 4-6 4M60 64h10"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ opacity: active ? [0.4, 1, 0.4] : 0.7 }}
        transition={
          active && !reduce
            ? { repeat: Infinity, duration: 1.6, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      />
    </svg>
  );
}

function RechargeMotif({
  active,
  reduce,
}: {
  active: boolean;
  reduce: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
    >
      <path d="M10 94h100" strokeWidth="1" opacity="0.35" />
      <path
        d="M34 46h42v26a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16V46Z"
        strokeWidth="1.5"
        opacity="0.75"
      />
      <path
        d="M76 54h8a8 8 0 0 1 0 16h-8"
        strokeWidth="1.5"
        opacity="0.75"
      />
      <path
        d="M44 34c-4-6 4-8 0-14M56 34c-4-6 4-8 0-14M68 34c-4-6 4-8 0-14"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {[0, 1, 2].map((ring) => (
        <motion.circle
          key={ring}
          cx="60"
          cy="62"
          r="28"
          strokeWidth="0.8"
          initial={false}
          animate={
            active && !reduce
              ? { scale: [1, 1.7], opacity: [0.28, 0] }
              : { scale: 1, opacity: 0.12 }
          }
          transition={
            active && !reduce
              ? {
                  repeat: Infinity,
                  duration: 4.2,
                  delay: ring * 1.3,
                  ease: "easeOut",
                }
              : { duration: 0.4 }
          }
          style={{ transformOrigin: "60px 62px" }}
        />
      ))}
    </svg>
  );
}

function Motif({
  id,
  active,
  reduce,
}: {
  id: string;
  active: boolean;
  reduce: boolean;
}) {
  if (id === "esports") return <EsportsMotif active={active} reduce={reduce} />;
  if (id === "motion") return <MotionLabMotif active={active} reduce={reduce} />;
  if (id === "tinkering") {
    return <TinkeringMotif active={active} reduce={reduce} />;
  }
  return <RechargeMotif active={active} reduce={reduce} />;
}

/* ------------------------------------------------------------------ */
/*  Corner highlights                                                  */
/* ------------------------------------------------------------------ */
function CornerHighlights({
  active,
  reduce,
}: {
  active: boolean;
  reduce: boolean;
}) {
  const transition = reduce ? { duration: 0 } : SPRING;
  return (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.7 }}
        transition={transition}
        style={{ transformOrigin: "top left" }}
        className="pointer-events-none absolute left-0 top-0 z-10 h-7 w-7 rounded-tl-2xl border-l-2 border-t-2 border-accent"
      />
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.7 }}
        transition={transition}
        style={{ transformOrigin: "bottom right" }}
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-7 w-7 rounded-br-2xl border-b-2 border-r-2 border-accent"
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Detail note with spring height expansion                           */
/* ------------------------------------------------------------------ */
function DetailNote({
  item,
  active,
  reduce,
  id,
}: {
  item: Hobby;
  active: boolean;
  reduce: boolean;
  id: string;
}) {
  return (
    <div id={id}>
      <AnimatePresence initial={false}>
        {active ? (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : SPRING}
            className="overflow-hidden"
          >
            <p className="pt-4 text-[13.5px] leading-relaxed text-muted">
              {item.detail}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function HobbiesSection() {
  const { hobbies } = profile;
  const reduce = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(hobbies.items[0].id);
  const active = hobbies.items.find((item) => item.id === activeId) ?? hobbies.items[0];
  const [featured, ...secondary] = hobbies.items;

  return (
    <section
      id="hobbies"
      aria-labelledby="hobbies-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal y={12} className="mb-4 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {hobbies.label}
              </span>
            </Reveal>
            <RevealHeading
              as="h2"
              id="hobbies-heading"
              lines={[
                <>
                  Outside the{" "}
                  <span className="text-accent">editor.</span>
                </>,
              ]}
              className="font-display text-[clamp(1.85rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
            />
          </div>
          <Reveal
            y={12}
            delay={0.06}
            className="max-w-[42ch] text-[14.5px] leading-relaxed text-muted lg:text-right"
          >
            {hobbies.note}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Featured flagship tile — Competitive Gaming & Free Fire Esports */}
          <Reveal y={22} className="min-w-0 lg:col-span-7">
            <article
              className={cn(
                "group relative flex h-full min-h-[400px] flex-col overflow-hidden rounded-2xl border bg-surface p-6 transition-colors duration-500 sm:p-8 lg:min-h-[480px]",
                activeId === featured.id
                  ? "border-accent/60"
                  : "border-line hover:border-accent/35",
              )}
            >
              <CornerHighlights
                active={activeId === featured.id}
                reduce={reduce}
              />

              {/* Telemetry motif */}
              <div
                className={cn(
                  "pointer-events-none absolute -bottom-16 -right-16 h-[320px] w-[320px] text-accent transition-opacity duration-700 sm:bottom-auto sm:right-[-8%] sm:top-1/2 sm:h-[430px] sm:w-[430px] sm:-translate-y-1/2",
                  activeId === featured.id ? "opacity-60" : "opacity-30",
                )}
              >
                <Motif id={featured.id} active={activeId === featured.id} reduce={reduce} />
              </div>

              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">
                    {featured.kicker}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.1em] text-muted">
                    {featured.index} / {String(hobbies.items.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 max-w-[15ch] font-display text-[clamp(1.8rem,4.6vw,2.85rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg">
                  {featured.title}
                </h3>

                <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-muted sm:text-base">
                  {featured.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.meta.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <DetailNote
                    item={featured}
                    active={activeId === featured.id}
                    reduce={reduce}
                    id={`hobby-detail-${featured.id}`}
                  />
                  <div className="mt-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors duration-500",
                        activeId === featured.id ? "bg-accent" : "bg-line",
                      )}
                    />
                    {activeId === featured.id
                      ? "Focus locked — tap a tile to switch"
                      : "Tap or hover to focus"}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveId(featured.id)}
                onMouseEnter={() => setActiveId(featured.id)}
                onFocus={() => setActiveId(featured.id)}
                aria-label={`Focus hobby: ${featured.title}`}
                aria-pressed={activeId === featured.id}
                aria-controls={`hobby-detail-${featured.id}`}
                className="absolute inset-0 z-20 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
              />
            </article>
          </Reveal>

          {/* Secondary expandable tiles */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5 lg:gap-5">
            {secondary.map((item, index) => {
              const isActive = activeId === item.id;
              return (
                <Reveal key={item.id} y={22} delay={0.06 + index * 0.05} className="flex-1">
                  <article
                    className={cn(
                      "group relative flex h-full flex-1 flex-col overflow-hidden rounded-2xl border bg-surface p-5 transition-colors duration-500 sm:p-6",
                      isActive
                        ? "border-accent/60"
                        : "border-line hover:border-accent/35",
                    )}
                  >
                    <CornerHighlights active={isActive} reduce={reduce} />

                    <div
                      className={cn(
                        "pointer-events-none absolute right-4 top-4 h-16 w-16 text-accent transition-opacity duration-700 sm:right-5 sm:top-5 sm:h-20 sm:w-20",
                        isActive ? "opacity-80" : "opacity-35",
                      )}
                    >
                      <Motif id={item.id} active={isActive} reduce={reduce} />
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col pr-16 sm:pr-20">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">
                          {item.kicker}
                        </span>
                        <span className="h-px w-5 bg-line" aria-hidden="true" />
                        <span className="font-mono text-[10.5px] tracking-[0.1em] text-muted">
                          {item.index}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-[clamp(1.2rem,2.4vw,1.5rem)] font-bold leading-[1.08] tracking-[-0.015em] text-fg">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 max-w-[44ch] text-[13.5px] leading-relaxed text-muted">
                        {item.summary}
                      </p>

                      <DetailNote
                        item={item}
                        active={isActive}
                        reduce={reduce}
                        id={`hobby-detail-${item.id}`}
                      />

                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
                        {item.meta.map((tag, tagIndex) => (
                          <span key={tag} className="inline-flex items-center gap-3">
                            {tagIndex > 0 ? (
                              <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden="true" />
                            ) : null}
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      onMouseEnter={() => setActiveId(item.id)}
                      onFocus={() => setActiveId(item.id)}
                      aria-label={`Focus hobby: ${item.title}`}
                      aria-pressed={isActive}
                      aria-controls={`hobby-detail-${item.id}`}
                      className="absolute inset-0 z-20 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                    />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Active focus panel */}
        <Reveal y={18} delay={0.08} className="mt-4 lg:mt-5">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-full w-[2px] bg-accent"
            />
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-10">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Active Focus — {active.kicker}
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={reduce ? { duration: 0 } : SPRING}
                  >
                    <h3 className="mt-2 font-display text-[1.15rem] font-bold leading-tight tracking-[-0.015em] text-fg sm:text-[1.3rem]">
                      {active.title}
                    </h3>
                    <p className="mt-2 max-w-[68ch] text-[14px] leading-relaxed text-muted">
                      {active.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex shrink-0 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span>
                  {active.index} / {String(hobbies.items.length).padStart(2, "0")}
                </span>
                <span className="h-1 w-24 overflow-hidden rounded-full bg-bg">
                  <motion.span
                    key={active.id}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.55, ease: "easeOut" }}
                    className="block h-full w-full origin-left bg-accent"
                  />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
