"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Five-question accordion with spring height transitions and a rotating
 * plus icon that turns into a cross when open.
 */
export default function FaqSection() {
  const { faq } = profile;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [headingFirst, ...headingRest] = faq.heading.split(" ");
  const headingSecond = headingRest.join(" ");

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal y={12} className="mb-4 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {faq.label}
              </span>
            </Reveal>
            <RevealHeading
              as="h2"
              id="faq-heading"
              lines={[
                headingFirst,
                <>
                  {headingSecond.replace(/\.$/, "")}
                  <span className="text-accent">.</span>
                </>,
              ]}
              className="font-display text-[clamp(1.85rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
            />
            <Reveal
              as="p"
              y={16}
              delay={0.06}
              className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-muted sm:text-base"
            >
              {faq.note}
            </Reveal>
            <Reveal
              y={16}
              delay={0.1}
              className="mt-8 hidden items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted lg:flex"
            >
              <span className="h-px w-10 bg-line" />
              {faq.index} / {String(faq.items.length).padStart(2, "0")} Answers
            </Reveal>
          </div>

          <ul className="m-0 list-none border-t border-line p-0">
            {faq.items.map((item, index) => {
              const open = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <li key={item.question} className="border-b border-line">
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full cursor-pointer items-start justify-between gap-5 py-5 text-left sm:py-6"
                    >
                      <span className="flex items-start gap-4">
                        <span className="mt-[3px] font-mono text-[10.5px] leading-none tracking-[0.1em] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-[15.5px] font-medium leading-snug transition-colors duration-300 sm:text-[17px]",
                            open ? "text-fg" : "text-fg/85",
                          )}
                        >
                          {item.question}
                        </span>
                      </span>
                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 26,
                        }}
                        className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-accent"
                      >
                        <Plus size={15} strokeWidth={2} />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        key="content"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 34,
                          mass: 0.7,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[62ch] pb-6 pl-[2.05rem] pr-8 text-[14.5px] leading-relaxed text-muted sm:pl-[2.35rem] sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
