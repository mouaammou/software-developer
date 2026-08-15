import Image from "next/image";
import { Images, Maximize2 } from "lucide-react";
import type { Project } from "./projects.data";
import { cn } from "@/lib/utils";

type ProjectCoverProps = {
  project: Project;
  /** featured covers fill the card's full height on large screens */
  featured: boolean;
  onOpen: () => void;
};

/**
 * The card thumbnail, doubling as the gallery trigger. Every overlay on it is
 * decorative — the button's own label carries the meaning for screen readers,
 * so the image stays `alt=""` rather than repeating the title.
 */
export default function ProjectCover({
  project,
  featured,
  onOpen,
}: ProjectCoverProps) {
  const count = project.screenshots.length;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`View ${count} screenshots of ${project.title}`}
      // inset ring instead of the global outline: the card clips its overflow,
      // and an offset outline would be cut off along the cover's three edges
      className="group/cover relative block w-full cursor-pointer overflow-hidden bg-bg-elevated-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset focus-visible:outline-none"
    >
      <div
        className={cn(
          "relative aspect-16/10 w-full",
          featured && "lg:aspect-auto lg:h-full lg:min-h-96",
        )}
      >
        <Image
          src={project.thumbnailImage}
          alt=""
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 576px, 92vw"
              : "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 92vw"
          }
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.04] group-focus-visible/cover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>

      {/* veil keeps the overlays legible on light screenshots and gives the
          cover a hover state without moving the image out from under it */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-ink/45 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-visible/cover:opacity-100 motion-reduce:transition-none"
      />

      <CoverPrompt />

      {/* always visible, so the gallery is discoverable on touch too, where
          nothing above ever reaches a hover state */}
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/90 px-2.5 py-1 text-xs font-semibold text-muted backdrop-blur-sm transition-colors duration-200 group-hover/card:border-accent group-hover/card:text-accent"
      >
        <Images size={12} />
        {count}
      </span>
    </button>
  );
}

/** The "click me" affordance that rises out of the veil on hover/focus. */
function CoverPrompt() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <span className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-bg/95 px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-card backdrop-blur-sm transition-[opacity,transform] duration-200 ease-out group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible/cover:translate-y-0 group-focus-visible/cover:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none">
        <Maximize2 size={15} strokeWidth={2.25} />
        View gallery
      </span>
    </span>
  );
}
