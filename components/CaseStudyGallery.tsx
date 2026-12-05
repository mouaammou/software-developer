"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import ProjectLightbox from "./ProjectLightbox";
import type { Project } from "./projects.data";

/**
 * Every screenshot of a case study, letterboxed rather than cropped (a UI
 * screenshot loses meaning at its edges) and captioned with its alt text —
 * the captions double as a walkthrough of the product. Any shot opens the
 * lightbox at that position.
 */
export default function CaseStudyGallery({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(0);

  function show(i: number) {
    setStart(i);
    setOpen(true);
  }

  return (
    <>
      <ol className="grid gap-6 sm:grid-cols-2">
        {project.screenshots.map((shot, i) => (
          <li key={shot.src} className={i === 0 ? "sm:col-span-2" : undefined}>
            <figure>
              <button
                type="button"
                onClick={() => show(i)}
                aria-haspopup="dialog"
                aria-label={`Enlarge screenshot ${i + 1}: ${shot.alt}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[1.25rem] border border-line bg-bg-elevated-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <div className={`relative w-full ${i === 0 ? "aspect-2/1" : "aspect-16/10"}`}>
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes={
                      i === 0
                        ? "(min-width: 1152px) 1104px, 92vw"
                        : "(min-width: 1152px) 540px, (min-width: 640px) 46vw, 92vw"
                    }
                    className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none sm:p-3"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/90 px-2.5 py-1 text-xs font-semibold text-muted opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 size={12} />
                  Enlarge
                </span>
              </button>
              <figcaption className="mt-3 flex gap-3 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {shot.alt}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <ProjectLightbox
        open={open}
        onClose={() => setOpen(false)}
        screenshots={project.screenshots}
        title={project.title}
        subtitle={project.tagline}
        initialIndex={start}
      />
    </>
  );
}
