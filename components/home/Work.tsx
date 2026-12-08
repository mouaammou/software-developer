import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "../BrandIcons";
import { codeProjects, featuredProjects, isRepositoryUrl, type Project } from "../projects.data";
import { site } from "../site.data";

/**
 * Three projects and three repositories, screenshot first. Cards carry only what
 * helps someone decide to click: what it is, one line, the stack and the
 * links. The depth lives on each project's page.
 */
export default function Work() {
  const githubBase = site.github.replace(/\/$/, "");
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl px-6 py-14 sm:py-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="work-title" className="headline text-[clamp(1.75rem,3.4vw,2.5rem)] text-ink">
          Selected work
        </h2>
        <p className="text-sm text-muted">
          Client work and open source
        </p>
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <li key={project.slug}>
            <ProjectCard project={project} priority={i < 2} />
          </li>
        ))}
        <li>
          <h3 className="text-xl font-semibold tracking-tight text-ink">Open source</h3>
          <p className="mt-1.5 mb-5 text-base text-muted">
            Systems and infrastructure, in the open.
          </p>
          <ul className="grid gap-3">
            {codeProjects.map((repo) => (
              <li key={repo.name}>
                <a
                  href={`${githubBase}/${repo.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col rounded-2xl bg-bg-elevated p-5 shadow-card ring-1 ring-line transition-shadow hover:shadow-float"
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
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {repo.description}
                  </span>
                  <span className="mt-3 text-xs font-medium text-muted-dim">
                    {repo.tech.join(" · ")}
                  </span>
                  <span className="sr-only">(opens GitHub in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </section>
  );
}

function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  const href = `/work/${project.slug}`;
  const external = project.website;
  const repo = project.repo && project.repo !== project.website ? project.repo : null;
  // the client line only adds something when it isn't the project's own name
  const by = project.confidential
    ? project.engagement
    : project.title.startsWith(project.client)
      ? null
      : project.client;

  return (
    <article className="group">
      {/* duplicate of the title link, so hidden from assistive tech */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-bg-elevated-2 shadow-card ring-1 ring-line transition-shadow duration-300 group-hover:shadow-float"
      >
        {project.cover.kind === "screenshot" ? (
          <Image
            src={project.cover.src}
            alt=""
            fill
            preload={priority}
            sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 92vw"
            className="object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none"
          />
        ) : project.confidential ? (
          <AgentCover />
        ) : (
          <FlowCover project={project} />
        )}
      </Link>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-ink">
          <Link href={href} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <span className="shrink-0 text-sm text-muted-dim">
          {[by, project.period].filter(Boolean).join(" · ")}
        </span>
      </div>
      <p className="mt-1.5 text-base leading-relaxed text-muted">{project.tagline}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {project.tech && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-muted-dim">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-5 text-sm font-semibold">
          {external && (
            <a
              href={external}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
            >
              {isRepositoryUrl(external) ? "Code" : "Live"}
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
          <Link
            href={href}
            className="group/d inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
          >
            Details
            <ArrowRight
              size={15}
              strokeWidth={2.3}
              aria-hidden="true"
              className="transition-transform group-hover/d:translate-x-0.5"
            />
            <span className="sr-only">: {project.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * No public screens (not launched yet, or the product has closed): show
 * the system itself, as words, rather than a decorative picture.
 */
function FlowCover({ project }: { project: Project }) {
  return (
    <div className="on-dark absolute inset-0 flex flex-col justify-between gap-4 p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-dim">
        {project.website ? "Product screens are private" : "The company has since closed"}
      </p>
      <div>
        <p className="headline text-[clamp(1.5rem,3vw,2.25rem)] text-ink">{project.title}</p>
        {project.flow && (
          <ol className="mt-5 flex flex-wrap items-center gap-2 text-sm font-medium">
            {project.flow.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-lg bg-white/6 px-2.5 py-1 text-ink ring-1 ring-white/10">
                  {step}
                </span>
                {i < project.flow!.length - 1 && (
                  <ArrowRight size={14} aria-hidden="true" className="text-accent" />
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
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
