import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getNextProject,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { profile } from "@/data/profile";
import ProjectVisual from "@/components/mockups/ProjectVisual";
import { Reveal, RevealHeading } from "@/components/ui/Reveal";
import { KineticLink } from "@/components/ui/KineticLink";
import { getProjectJsonLd } from "@/lib/schema";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const title = `${project.title} — ${project.platform} | ${profile.name}`;
  const description = `${project.summary} Built by Rahi Rahman, independent software developer.`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      project.title,
      ...project.stack,
      project.platform,
      "Rahi Rahman",
      "Independent Software Developer",
    ],
    authors: [{ name: profile.name }],
    creator: profile.name,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/work/${project.slug}`,
      siteName: profile.name,
      locale: "en_US",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
  };
}

const SECTION_LABEL =
  "font-mono text-[11px] uppercase tracking-[0.2em] text-accent";

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const meta = [
    { label: "Role", value: project.role },
    { label: "Tech Stack", value: project.stack.join(", ") },
    { label: "Year", value: project.year },
    { label: "Platform", value: project.platform },
  ];

  const liveLink = project.links.live ?? null;
  const jsonLd = getProjectJsonLd(project);

  return (
    <main id="main" className="relative overflow-x-clip pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        {/* 1 — Back navigation */}
        <div className="shell pt-8 sm:pt-10 lg:pt-12">
          <KineticLink
            href="/#work"
            className="gap-2.5 text-[13.5px] font-medium text-muted hover:text-fg"
          >
            <span className="inline-flex items-center gap-2.5">
              <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
              Back to Work
            </span>
          </KineticLink>
        </div>

        {/* 2 — Project header */}
        <header className="shell pt-8 sm:pt-12 lg:pt-16">
          <Reveal y={12} className="mb-4 flex items-center gap-4">
            <span className="font-mono text-[12px] tracking-[0.1em] text-accent">
              {project.index} /
            </span>
            <span className="h-px w-8 bg-line" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Case Study
            </span>
          </Reveal>

          <RevealHeading
            as="h1"
            lines={[project.title]}
            className="max-w-full break-words font-display text-[clamp(1.65rem,7.2vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
          />

          <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <Reveal
              y={18}
              delay={0.08}
              className="max-w-[58ch] text-[15px] leading-relaxed text-muted sm:text-[17px]"
            >
              <p>{project.summary}</p>
            </Reveal>

            {liveLink ? (
              <Reveal
                y={14}
                delay={0.14}
                className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3"
              >
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-fg hover:text-accent"
                >
                  Visit Live Site
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </Reveal>
            ) : project.badge ? (
              <Reveal
                y={14}
                delay={0.14}
                className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3"
              >
                <span className="inline-flex items-center rounded-full border border-line bg-surface px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                  {project.badge}
                </span>
              </Reveal>
            ) : null}
          </div>
        </header>

        {/* 3 — Metadata strip */}
        <section aria-label="Project details" className="shell mt-10 sm:mt-14">
          <Reveal y={16}>
            <dl className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-line py-5 sm:pr-6 sm:odd:border-r sm:odd:pr-6 lg:border-r lg:border-b-0 lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
                >
                  <dt className={SECTION_LABEL}>{item.label}</dt>
                  <dd className="mt-2 text-[14.5px] font-medium leading-snug text-fg">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* 4 — Hero preview banner */}
        <section aria-label="Project preview" className="shell mt-10 sm:mt-14">
          <Reveal y={24}>
            <div className="relative aspect-[19/12] w-full overflow-hidden rounded-xl bg-surface sm:aspect-[2/1]">
              <ProjectVisual
                project={project}
                kind="cover"
                art="cover"
                sizes="(max-width: 1440px) 92vw, 1320px"
                priority
              />
            </div>
          </Reveal>
        </section>

        {/* 5 — Narrative breakdown */}
        <div className="shell mt-16 flex flex-col gap-16 sm:mt-20 sm:gap-20 lg:mt-28 lg:gap-28">
          {/* Overview & Challenge */}
          <section
            aria-labelledby="overview-heading"
            className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16"
          >
            <div>
              <Reveal y={12} className="mb-3">
                <span className={SECTION_LABEL}>01 — Context</span>
              </Reveal>
              <RevealHeading
                id="overview-heading"
                lines={["Overview &", "Challenge"]}
                className="max-w-full break-words font-display text-[clamp(1.75rem,3.8vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
              />
            </div>
            <Reveal y={20} delay={0.06}>
              <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-muted sm:text-base">
                {project.overview.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "text-fg" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[14.5px] font-medium text-fg">
                  {project.overview.challengeIntro}
                </p>
                <ul className="mt-4 flex flex-col">
                  {project.overview.challenges.map((challenge, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-4 border-b border-line py-3.5 last:border-b-0"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] tracking-[0.08em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14.5px] leading-relaxed text-muted">
                        {challenge}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </section>

          {/* Engineering Architecture */}
          <section
            aria-labelledby="architecture-heading"
            className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16"
          >
            <div>
              <Reveal y={12} className="mb-3">
                <span className={SECTION_LABEL}>02 — System</span>
              </Reveal>
              <RevealHeading
                id="architecture-heading"
                lines={["Engineering", "Architecture"]}
                className="max-w-full break-words font-display text-[clamp(1.75rem,3.8vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
              />
            </div>
            <Reveal y={20} delay={0.06}>
              <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-muted sm:text-base">
                {project.architecture.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "text-fg" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <dl className="mt-8 border-t border-line">
                {project.architecture.pillars.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className="grid grid-cols-1 gap-2 border-b border-line py-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6"
                  >
                    <dt className="flex items-baseline gap-3 text-[15px] font-semibold text-fg">
                      <span className="font-mono text-[11px] tracking-[0.08em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {pillar.title}
                    </dt>
                    <dd className="text-[14.5px] leading-relaxed text-muted">
                      {pillar.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </section>

          {/* Key Features */}
          <section
            aria-labelledby="features-heading"
            className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16"
          >
            <div>
              <Reveal y={12} className="mb-3">
                <span className={SECTION_LABEL}>03 — Product</span>
              </Reveal>
              <RevealHeading
                id="features-heading"
                lines={["Key Features"]}
                className="max-w-full break-words font-display text-[clamp(1.75rem,3.8vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
              />
            </div>
            <Reveal y={20} delay={0.06}>
              <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
                {project.features.map((feature, index) => (
                  <li
                    key={feature.title}
                    className="border-b border-line py-6 sm:pr-8 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8"
                  >
                    <span className="font-mono text-[11px] tracking-[0.1em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2.5 text-[16px] font-semibold text-fg">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        </div>

        {/* 6 — UI Gallery */}
        <section
          aria-labelledby="gallery-heading"
          className="shell mt-16 sm:mt-20 lg:mt-28"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Reveal y={12} className="mb-3">
                <span className={SECTION_LABEL}>04 — Interface</span>
              </Reveal>
              <RevealHeading
                id="gallery-heading"
                lines={["Product Screens"]}
                className="max-w-full break-words font-display text-[clamp(1.75rem,3.8vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-fg"
              />
            </div>
            <Reveal
              y={12}
              delay={0.1}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:pb-2"
            >
              {String(project.gallery.length).padStart(2, "0")} Screens
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 md:grid-cols-2 md:gap-6 lg:gap-8">
            {project.gallery.map((item, index) => (
              <Reveal key={item.id} y={22} delay={index * 0.06}>
                <figure>
                  <div className="relative aspect-[19/12] w-full overflow-hidden rounded-xl bg-surface">
                    <ProjectVisual
                      project={project}
                      kind="gallery"
                      art={item.id}
                      index={index}
                      sizes="(max-width: 767px) 92vw, (max-width: 1440px) 46vw, 660px"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-baseline gap-3">
                    <span className="font-mono text-[11px] tracking-[0.1em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13.5px] leading-snug text-muted">
                      {item.caption}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      </article>

      {/* 7 — Next Project banner */}
      <section aria-labelledby="next-project-heading" className="mt-16 sm:mt-20 lg:mt-28">
        <div className="shell">
          <Link
            href={`/work/${nextProject.slug}`}
            scroll={false}
            className="group block border-t border-line py-10 sm:py-12 lg:py-16"
          >
            <div className="flex items-center justify-between gap-6">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  Next Project — {nextProject.index} /
                </p>
                <h2
                  id="next-project-heading"
                  className="mt-3 max-w-full break-words font-display text-[clamp(1.85rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:group-hover:translate-x-4"
                >
                  {nextProject.title}
                  <span className="text-accent">.</span>
                </h2>
                <p className="mt-3 max-w-[56ch] text-[14.5px] leading-relaxed text-muted sm:text-[15px]">
                  {nextProject.tagline}
                </p>
              </div>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-surface text-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-accent sm:h-16 sm:w-16">
                <ArrowRight size={22} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Compact footer */}
      <footer className="border-t border-line">
        <div className="shell flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
          <Link
            href="/"
            scroll={false}
            aria-label="Rahi Rahman — home"
            className="font-display text-[1.25rem] font-extrabold leading-none tracking-[-0.03em] text-fg"
          >
            {profile.logo}
            <span className="text-accent">.</span>
          </Link>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <Link href="/#work" scroll={false} className="hover:text-fg">
              All Work
            </Link>
            <Link href="/#contact" scroll={false} className="hover:text-fg">
              Contact
            </Link>
            <span>{profile.footer.copyright}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
