import Link from "next/link";
import type { Project } from "./projects.data";
import ProjectCover from "./ProjectCover";
import ProjectActions from "./ProjectActions";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  /** Spans the full grid row and lays out side-by-side on large screens. */
  featured?: boolean;
  onOpenScreenshots: () => void;
};

export default function ProjectCard({
  project,
  featured = false,
  onOpenScreenshots,
}: ProjectCardProps) {
  const titleId = `project-${project.id}-title`;

  return (
    // group/card drives the cover's hover state: pointing anywhere at the card
    // animates the whole thing, rather than only the half under the cursor
    <article
      aria-labelledby={titleId}
      className={cn(
        "group/card flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-bg-elevated",
        "transition-[transform,border-color,box-shadow] duration-200 ease-out",
        "hover:-translate-y-1 hover:border-muted-dim hover:shadow-card",
        "focus-within:border-muted-dim",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        featured && "sm:col-span-2 lg:grid lg:grid-cols-2 lg:items-stretch",
      )}
    >
      <ProjectCover
        project={project}
        featured={featured}
        onOpen={onOpenScreenshots}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {project.role}
        </p>

        <h3
          id={titleId}
          className={cn(
            "mt-3 text-2xl leading-tight font-bold tracking-tight text-ink",
            featured && "lg:text-3xl",
          )}
        >
          {/* the stretched-link pattern isn't used: the cover is its own
              button (gallery), so only the title links to the case study */}
          <Link
            href={`/work/${project.slug}`}
            className="transition-colors duration-200 hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-base font-medium text-muted">
          {project.tagline}
        </p>

        <p className="mt-4 text-base leading-relaxed text-muted">
          {project.summary}
        </p>

        {project.tech && project.tech.length > 0 && (
          <TechChips items={project.tech} />
        )}

        <ProjectActions project={project} />
      </div>
    </article>
  );
}

/** The stack, as a list — it's enumerable content, not decoration. */
function TechChips({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-semibold text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
