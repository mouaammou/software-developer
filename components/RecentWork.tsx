import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectIllustration from "./ProjectIllustration";
import {
  featuredProjects,
  moreProjects,
  type Project,
} from "./projects.data";
import { cn } from "@/lib/utils";

/**
 * Selected work. Featured projects get a full case-study row each: the
 * outcome as the headline, what I owned, and a cover that shows the product
 * (or, under NDA, how it works). Smaller projects share a compact grid.
 */
export default function RecentWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-28"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Selected work"
          lines={["Case studies"]}
          id="work-title"
        />
        <p className="max-w-sm text-lg leading-relaxed text-muted">
          Products I owned end to end for clients and startups: the problem,
          the decisions, and what shipped.
        </p>
      </div>

      <ol className="mt-14 space-y-6 sm:mt-16 sm:space-y-8">
        {featuredProjects.map((project, i) => (
          <li key={project.slug} className="reveal">
            <FeaturedRow project={project} index={i} />
          </li>
        ))}
      </ol>

      {moreProjects.length > 0 && (
        <div className="mt-20">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            <span aria-hidden="true" className="h-px w-6 bg-line" />
            More work
          </h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((project) => (
              <li key={project.slug} className="reveal">
                <MoreCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** `--tint` drives the cover backdrop and the illustration accents. */
function tintStyle(project: Project) {
  return { "--tint": project.tint } as CSSProperties;
}

function metaLine(project: Project) {
  return [project.client, project.engagement, project.period]
    .filter(Boolean)
    .join(" · ");
}

function FeaturedRow({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  const href = `/work/${project.slug}`;
  const titleId = `case-${project.slug}`;

  return (
    <article
      aria-labelledby={titleId}
      style={tintStyle(project)}
      className="surface group/row grid overflow-hidden rounded-[1.75rem] border border-line transition-[border-color,box-shadow] duration-300 hover:border-[color-mix(in_oklab,var(--tint)_45%,var(--line))] hover:shadow-card lg:grid-cols-[1.12fr_1fr]"
    >
      {/* cover: a duplicate of the title link, so it's hidden from the
          accessibility tree and the tab order */}
      <Link
        href={href}
        aria-hidden="true"
        tabIndex={-1}
        className={cn(
          "relative block min-h-72 overflow-hidden bg-[color-mix(in_oklab,var(--tint)_14%,var(--bg-elevated-2))] sm:min-h-96",
          "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(70%_60%_at_20%_0%,color-mix(in_oklab,var(--tint)_38%,transparent),transparent_70%)] before:content-['']",
          flipped && "lg:order-2",
        )}
      >
        <Cover project={project} />
      </Link>

      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold text-muted-dim tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {metaLine(project)}
        </p>

        <h3
          id={titleId}
          className="mt-3 text-2xl leading-snug font-semibold tracking-normal text-ink sm:text-[1.7rem]"
        >
          <Link
            href={href}
            className="transition-colors duration-200 hover:text-accent"
          >
            {project.outcome ?? project.summary}
          </Link>
        </h3>
        <p className="mt-2 text-sm font-medium text-muted">{project.title}</p>

        {project.owned && (
          <ul className="mt-6 space-y-2.5">
            {project.owned.map((line) => (
              <li
                key={line}
                className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/85"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent"
                >
                  <Check size={12} strokeWidth={3} />
                </span>
                {line}
              </li>
            ))}
          </ul>
        )}

        {project.tech && (
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-8">
          <Link
            href={href}
            aria-label={`Read the ${project.title} case study`}
            className="cta-glow group/cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
          >
            Read case study
            <ArrowRight
              size={16}
              strokeWidth={2.25}
              className="transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * Screenshots sit in a browser frame that bleeds off the bottom-right edge,
 * so every cover reads as the same set whatever the product looks like.
 */
function Cover({ project }: { project: Project }) {
  const { cover } = project;

  if (cover.kind === "illustration") {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5">
        <ProjectIllustration
          name={cover.name}
          className="h-full w-full transition-transform duration-500 ease-out group-hover/row:scale-[1.02] motion-reduce:transform-none"
        />
      </div>
    );
  }

  // the frame is wider than the panel, so the screenshot keeps its real
  // proportions and is cut off on the right instead of zoomed into a corner
  return (
    <div className="absolute inset-0 flex items-center pl-6 sm:pl-12">
      <BrowserFrame
        src={cover.src}
        url={cover.url}
        sizes="(min-width: 1024px) 760px, 125vw"
        className="w-[128%] max-w-none shrink-0 rounded-l-xl border-y border-l shadow-float transition-transform duration-500 ease-out group-hover/row:-translate-x-1.5 motion-reduce:transform-none"
      />
    </div>
  );
}

function BrowserFrame({
  src,
  url,
  sizes,
  className,
}: {
  src: string;
  url: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden border-line bg-bg-elevated",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-3 truncate rounded-md bg-bg-elevated-2 px-2.5 py-0.5 text-[0.7rem] font-medium text-muted">
          {url}
        </span>
      </div>
      <Image
        src={src}
        alt=""
        width={1904}
        height={968}
        sizes={sizes}
        className="h-auto w-full"
      />
    </div>
  );
}

function MoreCard({ project }: { project: Project }) {
  const external = project.website ?? project.repo;

  return (
    <article
      style={tintStyle(project)}
      className="surface group/more relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-muted-dim motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-[color-mix(in_oklab,var(--tint)_14%,var(--bg-elevated-2))] bg-[radial-gradient(70%_70%_at_20%_0%,color-mix(in_oklab,var(--tint)_34%,transparent),transparent_70%)] pt-6 pl-6">
        {project.cover.kind === "screenshot" ? (
          <BrowserFrame
            src={project.cover.src}
            url={project.cover.url}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 92vw"
            className="w-[135%] max-w-none rounded-tl-lg border-t border-l"
          />
        ) : (
          <ProjectIllustration name={project.cover.name} className="h-full w-full" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-dim">
          {metaLine(project)}
        </p>
        <h4 className="mt-2 text-lg font-bold leading-snug tracking-normal text-ink">
          {/* stretched link: the whole card opens the case study */}
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </Link>
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5 text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5 text-ink transition-colors group-hover/more:text-accent">
            Case study
            <ArrowRight size={14} strokeWidth={2.25} />
          </span>
          {external && (
            // above the stretched link, so it stays its own target
            <a
              href={external}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: open ${external.includes("github.com") ? "the code" : "the live site"} (new tab)`}
              className="relative z-10 inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
            >
              {external.includes("github.com") ? "Code" : "Live"}
              <ArrowUpRight size={14} strokeWidth={2.25} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
