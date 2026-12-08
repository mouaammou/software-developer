import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { education, experience } from "../experience.data";
import { cvHref } from "../site.data";

/** What I work with: the short version, grouped the way clients think. */
const expertise = [
  { area: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS" },
  { area: "Backend", items: "Node.js, PostgreSQL, Supabase, REST, WebSockets" },
  { area: "AI", items: "LLM APIs, AI agents, tool use, MCP servers" },
  { area: "Infra", items: "Docker, GitHub Actions, Vercel, Linux" },
];

/**
 * Experience first, education after: real delivery is what clients and
 * recruiters look for. The school's project map is one link away for
 * anyone who wants it, not on the main path.
 */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-line bg-bg-elevated"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="headline text-[clamp(1.75rem,3.4vw,2.5rem)] text-ink">
            About
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m a full-stack engineer based in Paris, working with
              startups and businesses, mostly remotely.
            </p>
            <p>
              I take products from the first spec to production: the data
              model, the backend, the interface and the deployment. Lately
              that includes AI agents and the tools they use.
            </p>
          </div>

          <dl className="mt-8 space-y-3">
            {expertise.map(({ area, items }) => (
              <div key={area} className="grid grid-cols-[5.5rem_1fr] gap-3 text-sm">
                <dt className="font-semibold text-ink">{area}</dt>
                <dd className="text-muted">{items}</dd>
              </div>
            ))}
          </dl>

          <Link
            href={cvHref}
            className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Full CV
            <ArrowUpRight size={15} strokeWidth={2.3} aria-hidden="true" />
          </Link>
        </div>

        <div>
          <h3 className="sr-only">Experience</h3>
          <ol className="divide-y divide-line">
            {experience.map((role) => (
              <li key={role.id} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                <p className="text-sm tabular-nums text-muted-dim sm:pt-0.5">{role.period}</p>
                <div>
                  <p className="font-semibold text-ink">
                    {role.caseStudy ? (
                      <Link
                        href={`/work/${role.caseStudy}`}
                        className="transition-colors hover:text-accent"
                      >
                        {role.org}
                      </Link>
                    ) : (
                      role.org
                    )}
                    <span className="font-normal text-muted"> · {role.role}</span>
                  </p>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{role.short}</p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-10 text-sm font-semibold text-ink">Education</h3>
          <ul className="mt-3 space-y-2 text-[0.95rem] text-muted">
            {education.map((school) => (
              <li key={school.id} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                <span className="text-sm tabular-nums text-muted-dim">{school.period}</span>
                <span>
                  <span className="text-ink">{school.org}</span> · {school.program}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/education"
            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink sm:ml-[10rem]"
          >
            Explore the 42 cursus, project by project
            <ArrowRight
              size={14}
              strokeWidth={2.3}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
