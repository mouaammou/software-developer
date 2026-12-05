import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import ProjectIllustration from "@/components/ProjectIllustration";
import { ExternalLink, actionPill } from "@/components/ProjectActions";
import { getProject, isRepositoryUrl, projects } from "@/components/projects.data";
import { cn } from "@/lib/utils";

/** Only the slugs in projects.data.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
    twitter: { title: project.title, description: project.summary },
  };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  // a separate repo link only when the main link isn't already the repo
  const repo =
    project.repo && project.repo !== project.website ? project.repo : null;

  return (
    <main className="flex-1">
      <article className="mx-auto max-w-6xl px-6 pt-28 pb-20 sm:pt-36">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          All work
        </Link>

        {/* ————— header ————— */}
        <header className="mt-8 border-b border-line pb-10">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Case study · {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="mt-3 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-ink">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">
            {project.summary}
          </p>

          {(project.website || repo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.website && (
                <ExternalLink
                  href={project.website}
                  title={project.title}
                  className="border-transparent bg-ink text-on-ink hover:border-transparent hover:bg-accent hover:text-on-accent"
                />
              )}
              {repo && <ExternalLink href={repo} title={project.title} />}
            </div>
          )}

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-dim">
                Role
              </dt>
              <dd className="mt-1.5 text-base font-medium text-ink">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-dim">
                Client
              </dt>
              <dd className="mt-1.5 text-base font-medium text-ink">
                {[project.client, project.engagement, project.period]
                  .filter(Boolean)
                  .join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-dim">
                Status
              </dt>
              <dd className="mt-1.5 text-base font-medium text-ink">
                {project.website && !isRepositoryUrl(project.website)
                  ? "Live in production"
                  : project.website
                    ? "Open source"
                    : project.client.startsWith("Confidential")
                      ? "In production · under NDA"
                      : "Private client platform"}
              </dd>
            </div>
          </dl>
        </header>

        {/* ————— story ————— */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <section aria-labelledby="context-title">
            <h2
              id="context-title"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-accent"
            >
              Context
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">
              {project.context}
            </p>

            {project.tech && project.tech.length > 0 && (
              <>
                <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  Stack
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line bg-bg-elevated px-3.5 py-1.5 text-sm font-semibold text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section
            aria-labelledby="built-title"
            className="rounded-[1.5rem] border border-line bg-bg-elevated p-7 sm:p-8"
          >
            <h2
              id="built-title"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-accent"
            >
              What I built
            </h2>
            <ul className="mt-5 space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-base leading-relaxed text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent"
                  >
                    <Check size={14} strokeWidth={2.75} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ————— screens, or how it works when there are none to show ————— */}
        {project.screenshots.length > 0 ? (
          <section aria-labelledby="screens-title" className="mt-20">
            <h2
              id="screens-title"
              className="text-[clamp(1.75rem,4vw,2.5rem)] font-black uppercase tracking-tight text-ink"
            >
              Walkthrough
            </h2>
            <p className="mt-2 text-base text-muted">
              {project.screenshots.length} screens. Select one to enlarge.
            </p>
            <div className="mt-8">
              <CaseStudyGallery project={project} />
            </div>
          </section>
        ) : (
          project.cover.kind === "illustration" && (
            <section aria-labelledby="how-title" className="mt-20">
              <h2
                id="how-title"
                className="text-[clamp(1.75rem,4vw,2.5rem)] font-black uppercase tracking-tight text-ink"
              >
                How it works
              </h2>
              <div
                style={{ "--tint": project.tint } as CSSProperties}
                className="mt-8 rounded-[1.5rem] border border-line bg-[color-mix(in_oklab,var(--tint)_16%,var(--bg-elevated-2))] p-6 sm:p-10"
              >
                <ProjectIllustration
                  name={project.cover.name}
                  className="mx-auto w-full max-w-3xl"
                />
              </div>
            </section>
          )
        )}

        {/* ————— next ————— */}
        <nav
          aria-label="More case studies"
          className="mt-20 flex flex-col gap-6 rounded-[1.5rem] border border-line bg-bg-elevated p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-dim">
              Next case study
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-ink">
              {next.title}
            </p>
            <p className="mt-1 text-base text-muted">{next.tagline}</p>
          </div>
          <Link
            href={`/work/${next.slug}`}
            className={cn(
              actionPill,
              "group shrink-0 self-start bg-ink text-on-ink hover:bg-accent hover:text-on-accent sm:self-auto",
            )}
          >
            Read next
            <ArrowRight
              size={16}
              strokeWidth={2.25}
              className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </Link>
        </nav>
      </article>
    </main>
  );
}
