"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/profile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type FilterId = "all" | "mobile" | "web" | "backend";

const CATEGORY_LABEL: Record<"mobile" | "web" | "backend", string> = {
  mobile: "Mobile",
  web: "Web",
  backend: "Backend & Payments",
};

/**
 * Filterable technology matrix. Category tabs share one spring-animated pill
 * (layoutId) and the grid reflows with motion layout transitions.
 */
export default function StackMatrix() {
  const { stackSection } = profile;
  const [filter, setFilter] = useState<FilterId>("all");

  const tools = useMemo(
    () =>
      stackSection.tools.filter(
        (tool) => filter === "all" || tool.category === filter,
      ),
    [filter, stackSection.tools],
  );

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <div className="mb-10 flex flex-col gap-8 sm:mb-12">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <Reveal y={12} className="mb-4 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {stackSection.label}
                </span>
              </Reveal>
              <RevealHeading
                as="h2"
                id="stack-heading"
                lines={[stackSection.heading]}
                className="font-display text-[clamp(1.85rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
              />
            </div>
            <Reveal
              y={12}
              delay={0.06}
              className="max-w-[34ch] text-[14.5px] leading-relaxed text-muted lg:text-right"
            >
              {stackSection.note}
            </Reveal>
          </div>

          <Reveal
            y={14}
            delay={0.08}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <div
              role="group"
              aria-label="Filter tools by category"
              className="flex flex-wrap gap-2"
            >
              {stackSection.filters.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    aria-pressed={active}
                    className={cn(
                      "relative cursor-pointer rounded-full px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors duration-300",
                      active
                        ? "text-on-accent"
                        : "bg-surface text-muted hover:text-fg",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="stack-filter-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-accent"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Showing {String(tools.length).padStart(2, "0")} /{" "}
              {String(stackSection.tools.length).padStart(2, "0")}
            </p>
          </Reveal>
        </div>

        <motion.ul
          layout
          className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {tools.map((tool) => (
              <motion.li
                key={tool.name}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -6 }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                  mass: 0.6,
                }}
                className="relative flex min-h-[142px] flex-col overflow-hidden rounded-xl border border-line bg-surface p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.15rem] font-bold leading-tight tracking-[-0.01em] text-fg">
                    {tool.name}
                  </h3>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                    {CATEGORY_LABEL[tool.category]}
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  {tool.usage}
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
