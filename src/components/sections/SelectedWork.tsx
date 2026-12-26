"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import ProjectPreviewModal from "@/components/ui/ProjectPreviewModal";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export default function SelectedWork() {
  const [preview, setPreview] = useState<Project | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = usePrefersReducedMotion();

  const closePreview = useCallback(() => setPreview(null), []);

  // Rows slide in from the left while their hairline divider draws across.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-work-row]"));
    if (rows.length === 0) return;
    const dividers = rows
      .map((row) => row.querySelector<HTMLElement>("[data-work-divider]"))
      .filter((el): el is HTMLElement => el !== null);

    if (reduce) {
      rows.forEach((row) => {
        row.style.opacity = "1";
        row.style.transform = "none";
      });
      dividers.forEach((divider) => {
        divider.style.transform = "scaleX(1)";
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      rows.forEach((row) => {
        const divider = row.querySelector<HTMLElement>("[data-work-divider]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
        });
        tl.fromTo(
          row,
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" },
          0,
        );
        if (divider) {
          tl.fromTo(
            divider,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
            0.05,
          );
        }
      });
    }, list);

    return () => ctx.revert();
  }, [reduce]);

  const handleRowClick = (
    event: MouseEvent<HTMLAnchorElement>,
    project: Project,
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    setPreview(project);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-x-clip py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        {/* Section header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal y={12} className="mb-4 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                {profile.work.label}
              </span>
            </Reveal>
            <RevealHeading
              as="h2"
              id="work-heading"
              lines={[profile.work.heading]}
              className="font-display text-[clamp(1.85rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg"
            />
          </div>
          <Reveal
            y={12}
            delay={0.1}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:pb-2"
          >
            {profile.work.countLabel}
          </Reveal>
        </div>

        {/* Editorial project index */}
        <ul ref={listRef} className="mt-10 border-t border-line sm:mt-14">
          {projects.map((project) => (
            <li
              key={project.slug}
              data-work-row=""
              data-reveal=""
              className="relative will-change-transform"
              style={{ opacity: 0, transform: "translate3d(-24px, 0, 0)" }}
            >
              <Link
                href={`/work/${project.slug}`}
                scroll={false}
                onClick={(event) => handleRowClick(event, project)}
                aria-haspopup="dialog"
                className="group grid grid-cols-1 gap-3 py-6 outline-offset-[-4px] sm:gap-3.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_auto] lg:items-center lg:gap-10 lg:py-7"
              >
                {/* Left — index + title */}
                <div className="flex min-w-0 items-baseline gap-4">
                  <span className="shrink-0 font-mono text-[12px] tracking-[0.08em] text-accent">
                    {project.index} /
                  </span>
                  <h3 className="min-w-0 max-w-full break-words font-display text-[clamp(1.5rem,4.2vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                    {project.title}
                  </h3>
                </div>

                {/* Center — one-line summary + compact stack */}
                <div className="min-w-0 lg:pl-2">
                  <p className="max-w-[52ch] text-[14px] leading-snug text-muted sm:text-[15px]">
                    {project.tagline}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/80 sm:text-[10.5px]">
                    {project.stack.slice(0, 3).map((item, itemIndex) => (
                      <span key={item}>
                        {itemIndex > 0 ? (
                          <span className="mx-1.5 text-accent">/</span>
                        ) : null}
                        {item}
                      </span>
                    ))}
                  </p>
                </div>

                {/* Right — year + diagonal arrow */}
                <div className="flex items-center justify-between gap-6 lg:justify-end lg:gap-7">
                  <span className="font-mono text-[12px] text-muted">
                    {project.year}
                  </span>
                  <ArrowUpRight
                    size={26}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:translate-x-1.5 group-hover:text-accent"
                  />
                </div>
              </Link>

              {/* Hairline divider that draws left-to-right */}
              <span
                aria-hidden="true"
                data-work-divider=""
                data-reveal-line=""
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-line will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </li>
          ))}
        </ul>
      </div>

      <ProjectPreviewModal project={preview} onClose={closePreview} />
    </section>
  );
}
