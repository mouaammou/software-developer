import { ArrowUpRight, Images } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { isRepositoryUrl, type Project } from "./projects.data";
import { cn } from "@/lib/utils";

/** shared pill geometry, so the two actions always read as one control group */
const actionPill =
  "inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100";

type ProjectActionsProps = {
  project: Project;
  onOpenScreenshots: () => void;
};

export default function ProjectActions({
  project,
  onOpenScreenshots,
}: ProjectActionsProps) {
  const count = project.screenshots.length;

  return (
    // mt-auto pins the actions to the bottom so buttons line up across cards
    // whose descriptions differ in length
    <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
      {project.website && (
        <WebsiteLink href={project.website} title={project.title} />
      )}

      <button
        type="button"
        onClick={onOpenScreenshots}
        aria-haspopup="dialog"
        aria-label={`View ${count} screenshots of ${project.title}`}
        className={cn(
          actionPill,
          "border border-line bg-bg text-ink hover:border-ink hover:bg-bg-elevated-2",
        )}
      >
        <Images size={16} />
        Screenshots
        <span className="text-muted">{count}</span>
      </button>
    </div>
  );
}

/**
 * The primary action. A few projects link to source rather than a deployment,
 * so the label, icon and accessible name follow the destination instead of
 * promising a live site.
 */
function WebsiteLink({ href, title }: { href: string; title: string }) {
  const isRepo = isRepositoryUrl(href);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${isRepo ? "View the code for" : "Visit the live site for"} ${title} (opens in a new tab)`}
      className={cn(
        actionPill,
        "group/link bg-ink text-white hover:bg-accent",
      )}
    >
      {isRepo && <GithubIcon size={16} />}
      {isRepo ? "View code" : "Visit site"}
      <ArrowUpRight
        size={16}
        strokeWidth={2.25}
        className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      />
    </a>
  );
}
