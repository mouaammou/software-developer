"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Images } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import ProjectLightbox from "./ProjectLightbox";
import {
  projects,
  projectImages,
  projectCover,
  type Project,
} from "./projects.data";

/**
 * A grid of compact project cards rather than one large slide at a time —
 * every project is visible without swiping, and each card fans out its
 * first three screenshots so there's something to actually look at before
 * opening the full set.
 */
export default function RecentWork() {
  // `active` stays set while the lightbox plays its exit animation
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  function openLightbox(project: Project) {
    setActive(project);
    setOpen(true);
  }

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <SectionHeading
        eyebrow="Selected work"
        lines={["Recent", "Work"]}
        id="work-title"
      />

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        Real systems, shipped end to end. Open a project to flip through
        every screenshot.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onOpen={() => openLightbox(project)}
          />
        ))}
      </div>

      <ProjectLightbox
        open={open}
        onClose={() => setOpen(false)}
        images={active ? projectImages(active) : []}
        title={active?.title ?? ""}
        subtitle={active?.type}
        hue={active?.hue ?? "#d9450c"}
      />
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const shots = projectImages(project).slice(0, 3);

  return (
    <article className="flex flex-col rounded-[1.5rem] border border-line bg-bg-elevated p-5 sm:p-6">
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`View ${project.title} screenshots`}
        className="group relative block w-full"
      >
        {/* fanned screenshot stack — 3 shots offset behind the cover so
            the card reads as "a real product" at a glance, not one crop */}
        <div className="relative aspect-16/10 w-full">
          {shots.map((src, i) => {
            const depth = shots.length - 1 - i;
            const isTop = i === 0;
            return (
              <span
                key={src}
                className={`absolute inset-0 overflow-hidden rounded-xl border border-line bg-bg-elevated-2 shadow-[0_10px_30px_rgba(26,26,26,0.10)] transition-transform duration-300 ease-out ${
                  isTop ? "group-hover:-translate-y-1" : ""
                } motion-reduce:transition-none`}
                style={{
                  transform: `translate(${depth * 10}px, ${depth * -10}px) rotate(${depth * 2.5}deg)`,
                  zIndex: shots.length - depth,
                }}
              >
                <Image
                  src={i === 0 ? projectCover(project) : src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 340px, 90vw"
                  className="object-cover object-top"
                />
              </span>
            );
          })}
        </div>

        <span className="absolute -bottom-3 right-2 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-1 text-[11px] font-semibold text-muted shadow-[0_6px_16px_rgba(26,26,26,0.10)] transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
          <Images size={12} />
          {project.imageCount}
        </span>
      </button>

      <div className="mt-7">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-dim">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.hue }}
          />
          {project.type}
          <span aria-hidden="true">·</span>
          {project.year}
        </p>

        <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">
          {project.title}
        </h3>

        <p className="mt-3 text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent"
            >
              Live demo
              <ArrowUpRight
                size={16}
                strokeWidth={2.25}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
          )}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink"
          >
            <Images size={16} />
            All screenshots
          </button>
        </div>
      </div>
    </article>
  );
}
