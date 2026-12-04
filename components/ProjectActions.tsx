import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { isRepositoryUrl, type Project } from "./projects.data";
import { cn } from "@/lib/utils";

/** shared pill geometry, so the actions always read as one control group */
export const actionPill =
  "inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

export default function ProjectActions({ project }: { project: Project }) {
  return (
    // mt-auto pins the actions to the bottom so buttons line up across cards
    // whose descriptions differ in length
    <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
      <Link
        href={`/work/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
        className={cn(
          actionPill,
          "group/link bg-ink text-on-ink hover:bg-accent hover:text-on-accent",
        )}
      >
        Read case study
        <ArrowRight
          size={16}
          strokeWidth={2.25}
          className="transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
        />
      </Link>

      {project.website && (
        <ExternalLink href={project.website} title={project.title} />
      )}
    </div>
  );
}

/**
 * The outbound action. A few projects link to source rather than a
 * deployment, so the label, icon and accessible name follow the destination
 * instead of promising a live site.
 */
export function ExternalLink({
  href,
  title,
  className,
}: {
  href: string;
  title: string;
  className?: string;
}) {
  const isRepo = isRepositoryUrl(href);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${isRepo ? "View the code for" : "Visit the live site for"} ${title} (opens in a new tab)`}
      className={cn(
        actionPill,
        "group/ext border border-line bg-bg text-ink hover:border-ink hover:bg-bg-elevated-2",
        className,
      )}
    >
      {isRepo && <GithubIcon size={16} />}
      {isRepo ? "View code" : "Visit site"}
      <ArrowUpRight
        size={16}
        strokeWidth={2.25}
        className="transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      />
    </a>
  );
}
