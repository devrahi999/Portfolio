"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectVisual from "@/components/mockups/ProjectVisual";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

type ProjectPreviewModalProps = {
  project: Project | null;
  onClose: () => void;
};

const SPRING = { type: "spring" as const, stiffness: 320, damping: 34, mass: 0.8 };

/**
 * Slide-over project preview. Solid modal surface, hairline border, dimmed
 * backdrop. Locks Lenis + page scrolling while open, closes on Esc, backdrop
 * click, or the close button, and restores focus afterwards.
 */
export default function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  const { stop, start } = useSmoothScroll();
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = project !== null;

  useEffect(() => {
    if (!open) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      start();
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open, onClose, stop, start]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-preview"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-preview-title"
          className="fixed inset-0 z-[95]"
        >
          <motion.button
            type="button"
            aria-label="Close project preview"
            onClick={onClose}
            tabIndex={-1}
            className="absolute inset-0 h-full w-full cursor-default bg-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />

          <motion.div
            key={project.slug}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={SPRING}
            data-lenis-prevent=""
            className="absolute right-0 top-0 flex h-full w-full flex-col overflow-y-auto overscroll-contain border-l border-line bg-modal sm:max-w-[540px] lg:max-w-[600px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-8 sm:py-6">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {project.index} / Project Preview
                </p>
                <h2
                  id="project-preview-title"
                  className="mt-2 max-w-full break-words font-display text-[clamp(1.65rem,7.2vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
                >
                  {project.title}
                  <span className="text-accent">.</span>
                </h2>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {project.year} · {project.role}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-fg hover:text-accent"
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-6 sm:px-8">
              <div className="relative aspect-[19/12] w-full overflow-hidden rounded-xl border border-line bg-surface">
                <ProjectVisual
                  project={project}
                  kind="cover"
                  art="cover"
                  sizes="(max-width: 639px) 100vw, 600px"
                />
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-fg">
                {project.summary}
              </p>

              <ul
                aria-label="Tech stack"
                className="mt-5 flex flex-wrap gap-2"
              >
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-surface px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  Highlights
                </p>
                <ul className="mt-3 border-t border-line">
                  {project.features.slice(0, 4).map((feature, index) => (
                    <li
                      key={feature.title}
                      className="flex items-start gap-4 border-b border-line py-3.5"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] tracking-[0.08em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-fg">
                          {feature.title}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                          {feature.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action footer */}
            <div className="sticky bottom-0 mt-auto border-t border-line bg-modal px-5 py-4 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-fg hover:text-accent"
                    >
                      Visit Live Site
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : project.badge ? (
                    <span className="inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                      {project.badge}
                    </span>
                  ) : null}
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  scroll={false}
                  onClick={onClose}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent hover:bg-accent-bright"
                >
                  Open Full Case Study
                  <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
