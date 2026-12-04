"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectLightbox from "./ProjectLightbox";
import { projects, type Project } from "./projects.data";

/**
 * A grid of project cards, each opening the full screenshot set in a
 * lightbox. The first card is featured across the full row — it anchors the
 * section and keeps the odd project count from leaving a half-empty row.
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
        Real systems, shipped end to end. Read a case study for the full
        story, or open a cover to flip through every screenshot.
      </p>

      {/* default stretch alignment: cards in a row share a height, so the
          mt-auto action rows line up */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={i === 0}
            onOpenScreenshots={() => openLightbox(project)}
          />
        ))}
      </div>

      <ProjectLightbox
        open={open}
        onClose={() => setOpen(false)}
        screenshots={active?.screenshots ?? []}
        title={active?.title ?? ""}
        subtitle={active?.tagline}
      />
    </section>
  );
}
