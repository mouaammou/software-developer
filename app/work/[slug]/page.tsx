import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import { getProject, isRepositoryUrl, projects } from "@/components/projects.data";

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
  const facts = [
    { label: "Role", value: project.role },
    { label: "Client", value: [project.client, project.engagement].join(" · ") },
    ...(project.period ? [{ label: "When", value: project.period }] : []),
  ];

  return (
    <main className="flex-1">
      <article className="mx-auto max-w-6xl px-6 pt-28 pb-20 sm:pt-32">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          All work
        </Link>

        {/* ————— header ————— */}
        <header className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h1 className="headline text-[clamp(2.25rem,5vw,3.75rem)] text-ink">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted">
              {project.summary}
            </p>
            {(project.website || repo) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noreferrer"
                    className="cta group px-5 py-3 text-sm"
                  >
                    {isRepositoryUrl(project.website) ? "View the code" : "Visit the live site"}
                    <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
                  </a>
                )}
                {repo && (
                  <a
                    href={repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-[0.85rem] px-5 py-3 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink"
                  >
                    <GithubIcon size={16} />
                    Source code
                  </a>
                )}
              </div>
            )}
          </div>
          <dl className="grid gap-4 text-sm sm:grid-cols-3 lg:grid-cols-1 lg:justify-self-end">
            {facts.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[4.5rem_1fr] gap-3">
                <dt className="text-muted-dim">{label}</dt>
                <dd className="font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* ————— screens first: show, then tell ————— */}
        <div className="mt-12">
          {project.screenshots.length > 0 ? (
            <CaseStudyGallery project={project} />
          ) : (
            project.flow && (
              <div className="on-dark rounded-3xl px-6 py-12 sm:px-12">
                <p className="text-sm text-muted">
                  No screenshots to share. How it works:
                </p>
                <ol className="mt-5 flex flex-wrap items-center gap-3 text-base font-semibold sm:text-lg">
                  {project.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="rounded-xl bg-white/6 px-4 py-2 text-ink ring-1 ring-white/10">
                        {step}
                      </span>
                      {i < project.flow!.length - 1 && (
                        <ArrowRight size={18} aria-hidden="true" className="text-accent" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )
          )}
        </div>

        {/* ————— the details ————— */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="space-y-10">
            <Block title="Overview">
              <p className="text-lg leading-relaxed text-ink/85">{project.context}</p>
            </Block>
            {project.architecture && (
              <Block title="How it's built">
                <List items={project.architecture} numbered />
              </Block>
            )}
            {project.tech && (
              <Block title="Technologies">
                <p className="text-base text-ink/85">{project.tech.join(" · ")}</p>
              </Block>
            )}
          </div>
          <div className="space-y-10">
            {project.responsibilities && (
              <Block title="What I did">
                <List items={project.responsibilities} />
              </Block>
            )}
            {project.features && (
              <Block title="Key features">
                <List items={project.features} />
              </Block>
            )}
          </div>
        </div>

        {/* ————— next ————— */}
        <nav
          aria-label="Next project"
          className="mt-20 border-t border-line pt-8"
        >
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-wrap items-end justify-between gap-4"
          >
            <span>
              <span className="block text-sm text-muted-dim">Next project</span>
              <span className="headline mt-1 block text-[clamp(1.5rem,3vw,2.25rem)] text-ink transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </span>
            <ArrowRight
              size={28}
              strokeWidth={2}
              aria-hidden="true"
              className="text-ink transition-transform group-hover:translate-x-1"
            />
          </Link>
        </nav>
      </article>
    </main>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function List({ items, numbered }: { items: string[]; numbered?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={item} className="flex gap-3 text-base leading-relaxed text-ink/85">
          {numbered ? (
            <span className="mt-0.5 w-5 shrink-0 font-mono text-sm text-muted-dim">
              {String(i + 1).padStart(2, "0")}
            </span>
          ) : (
            <Check size={18} strokeWidth={2.6} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}
