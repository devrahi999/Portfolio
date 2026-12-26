import Image from "next/image";
import type { Project } from "@/data/projects";
import ProjectMockup from "./ProjectMockup";

type ProjectVisualProps = {
  project: Project;
  /** "cover" for the main visual, "gallery" for case-study screens. */
  kind?: "cover" | "gallery";
  /** Artboard id to render when no real screenshot is configured. */
  art?: string;
  /** Gallery index (only used when kind === "gallery"). */
  index?: number;
  sizes: string;
  priority?: boolean;
};

/**
 * Renders a project visual inside a positioned container: a real screenshot
 * when one is configured in src/data/projects.ts, otherwise the built-in
 * obsidian/emerald mockup artboard.
 */
export default function ProjectVisual({
  project,
  kind = "cover",
  art = "cover",
  index = 0,
  sizes,
  priority = false,
}: ProjectVisualProps) {
  const galleryItem = project.gallery[index];
  const realImage =
    kind === "cover" ? project.coverImage : (galleryItem?.image ?? null);

  if (realImage) {
    const alt =
      kind === "cover"
        ? `${project.title} — ${project.tagline}`
        : `${project.title} — ${galleryItem?.caption ?? project.title}`;

    return (
      <Image
        src={realImage}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }

  return (
    <ProjectMockup
      slug={project.slug}
      art={art}
      title={
        kind === "cover"
          ? `${project.title} — ${project.tagline}`
          : `${project.title} — ${galleryItem?.caption ?? project.title}`
      }
    />
  );
}
