import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { GithubIcon } from "../BrandIcons";
import { codeProjects, featuredProjects, isRepositoryUrl, type Project } from "../projects.data";
import { site } from "../site.data";
import { cn } from "@/lib/utils";

/** GitHub's own language colours, for the dot on each repository card. */
const languageColor: Record<string, string> = {
  "C++": "#f34b7d",
  Docker: "#384d54",
  JavaScript: "#f1e05a",
};

/**
 * The work, as a bento: the current project wide, the next two side by
 * side, then the open-source builds. Every card: picture first, then what
 * it is, three wins, the stack and the links. Depth lives on each page.
 */
export default function Work() {
  const [lead, ...rest] = featuredProjects;
  const githubBase = site.github.replace(/\/$/, "");

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <p className="font-hand text-2xl text-accent sm:text-3xl">Selected work</p>
          <h2 id="work-title" className="headline mt-1 text-[clamp(1.9rem,3.6vw,2.75rem)] text-ink">
            Products I&apos;ve built and shipped.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          Client work end to end, from the first spec to production.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {lead && <ProjectCard project={lead} index={0} wide priority />}
        {rest.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i + 1} priority={i === 0} />
        ))}
      </div>

      {/* ——— open source ——— */}
      <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-ink">Open source</h3>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-ink"
        >
          <GithubIcon size={15} />
          All repositories
          <ArrowUpRight
            size={14}
            strokeWidth={2.3}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {codeProjects.map((repo) => (
          <li key={repo.name}>
            <a
              href={`${githubBase}/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-2xl bg-bg-elevated p-5 shadow-card ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-float motion-reduce:hover:translate-y-0"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-semibold text-ink">
                  <GithubIcon size={16} className="text-muted" />
                  {repo.name}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="text-muted-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </span>
              <span className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{repo.description}</span>
              <span className="mt-4 flex items-center gap-2 text-xs font-medium text-muted-dim">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: languageColor[repo.tech[0]] ?? "var(--muted-dim)" }}
                />
                {repo.tech.join(" · ")}
              </span>
              <span className="sr-only">(opens GitHub in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  wide = false,
  priority = false,
}: {
  project: Project;
  index: number;
  wide?: boolean;
  priority?: boolean;
}) {
  const href = `/work/${project.slug}`;
  const external = project.website;
  const repo = project.repo && project.repo !== project.website ? project.repo : null;
  const meta = [project.confidential ? project.engagement : project.client, project.period]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      className={cn(
        "group flex flex-col rounded-3xl bg-bg-elevated p-3 shadow-card ring-1 ring-line transition-shadow duration-300 hover:shadow-float sm:p-4",
        wide && "md:col-span-2 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-4",
      )}
    >
      {/* the picture; a duplicate of the title link, so hidden from assistive tech */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "relative block overflow-hidden rounded-2xl bg-bg-elevated-2 ring-1 ring-line",
          // the illustrated cover needs a little more height on phones
          project.cover.kind === "screenshot" ? "aspect-[16/10]" : "aspect-[4/3] sm:aspect-[2/1] lg:aspect-[16/10]",
        )}
      >
        {project.cover.kind === "screenshot" ? (
          <Image
            src={project.cover.src}
            alt=""
            fill
            preload={priority}
            sizes={wide ? "(min-width: 1024px) 620px, 92vw" : "(min-width: 768px) 46vw, 92vw"}
            className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <AgentCover />
        )}
        <span className="absolute right-3 bottom-3 inline-flex translate-y-1 items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0c1329] opacity-0 shadow-card transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transform-none">
          View project
          <ArrowRight size={13} strokeWidth={2.5} />
        </span>
      </Link>

      <div className={cn("flex flex-1 flex-col px-2 pt-5 pb-2 sm:px-3", wide && "lg:px-6 lg:py-6")}>
        <div className="flex items-center justify-between gap-4 text-xs font-medium text-muted-dim">
          <span className="font-mono tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          <span>{meta}</span>
        </div>

        <h3 className={cn("mt-3 font-semibold tracking-tight text-ink", wide ? "text-2xl sm:text-[1.7rem]" : "text-xl sm:text-2xl")}>
          <Link href={href} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-base leading-relaxed text-muted">{project.tagline}</p>

        {project.highlights && (
          <ul className="mt-5 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-[0.92rem] text-ink/85">
                <span className="mt-0.5 flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-full bg-brand/15 text-accent">
                  <Check size={11} strokeWidth={3} aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        )}

        {project.tech && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.slice(0, 5).map((t) => (
              <li key={t} className="rounded-md bg-bg px-2 py-1 text-xs font-medium text-muted ring-1 ring-line">
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-semibold">
          <Link
            href={href}
            className="group/d inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
          >
            Read the case study
            <ArrowRight
              size={15}
              strokeWidth={2.3}
              aria-hidden="true"
              className="transition-transform group-hover/d:translate-x-0.5"
            />
            <span className="sr-only">: {project.title}</span>
          </Link>
          {external && (
            <a
              href={external}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
            >
              {isRepositoryUrl(external) ? "Code" : "Live site"}
              <ArrowUpRight size={15} strokeWidth={2.3} aria-hidden="true" />
              <span className="sr-only">: {project.title} (new tab)</span>
            </a>
          )}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
            >
              Code
              <ArrowUpRight size={15} strokeWidth={2.3} aria-hidden="true" />
              <span className="sr-only">: {project.title} (new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** what the agent session shows, step by step */
const agentSteps = [
  { label: "Planning the level", done: true },
  { label: "Placing parts in Roblox Studio", done: true },
  { label: "Adding game scripts", done: true },
  { label: "Playtesting", done: false },
];

/**
 * Confidential client: no real screens. An interface-style illustration of
 * what the product does (a prompt in, an agent working inside the game
 * editor), labelled as an illustration so it can't pass for the product.
 */
function AgentCover() {
  return (
    <div className="on-dark absolute inset-0 flex flex-col p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-md bg-white/8 px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
          Confidential · illustration
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
      </div>

      <div className="mt-auto space-y-3">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm font-medium text-[#0c1329] sm:text-base">
          &ldquo;Make an obby with lava and checkpoints&rdquo;
        </p>
        <ul className="w-full max-w-sm space-y-1.5 rounded-2xl bg-white/6 p-4 font-mono text-xs ring-1 ring-white/10 sm:text-[0.8rem]">
          {agentSteps.map(({ label, done }) => (
            <li key={label} className="flex items-center gap-2.5 text-ink">
              <span
                aria-hidden="true"
                className={
                  done
                    ? "flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[0.6rem] font-bold text-on-brand"
                    : "h-4 w-4 animate-pulse rounded-full ring-2 ring-accent motion-reduce:animate-none"
                }
              >
                {done ? "✓" : ""}
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
