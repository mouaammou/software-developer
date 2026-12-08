import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import { site, skills } from "@/components/site.data";
import { getProject, projects } from "@/components/projects.data";
import { education, experience } from "@/components/experience.data";
import { nodes } from "@/components/cursus.data";

export const metadata: Metadata = {
  title: "CV",
  description: `CV of ${site.name}: ${site.pitch}`,
  alternates: { canonical: "/cv" },
};

/**
 * A one-page resume generated from the same data as the site, so it can
 * never drift out of date. Styled for screen and for print: "Download PDF"
 * opens the print dialog, where "Save as PDF" produces the file.
 */
/** Projects already covered by a role in Experience aren't listed twice. */
const experienceSlugs = new Set(
  experience.map((r) => r.caseStudy).filter((s): s is string => Boolean(s)),
);

export default function CvPage() {
  const cursus = nodes.filter((n) => n.tone !== "secondary").map((n) => n.name);
  const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <main className="mx-auto w-full max-w-4xl px-6 pt-28 pb-20 sm:pt-32 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          Back to the portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="rounded-[1.5rem] border border-line bg-bg-elevated p-8 sm:p-12 print:rounded-none print:border-0 print:p-0 print:text-[10.5pt]">
        {/* ————— header ————— */}
        <header className="border-b border-line pb-6">
          <h1 className="headline text-4xl text-ink sm:text-5xl print:text-3xl">
            {site.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-accent">
            {site.role}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <li>{site.workMode}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github} className="hover:text-accent">
                {host(site.github)}
              </a>
            </li>
            <li>
              <a href={site.linkedin} className="hover:text-accent">
                {host(site.linkedin)}
              </a>
            </li>
          </ul>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink">
            {site.pitch} Open to {site.lookingFor}.
          </p>
        </header>

        {/* ————— experience ————— */}
        <CvSection title="Experience">
          {experience.map((m) => (
            <div key={m.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-bold text-ink">
                  {m.org}{" "}
                  <span className="font-medium text-muted">· {m.role}</span>
                </h3>
                <p className="text-sm text-muted-dim">{m.period}</p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {m.summary}
              </p>
              {m.caseStudy && getProject(m.caseStudy)?.tech && (
                <p className="mt-1.5 text-xs font-medium text-muted-dim">
                  {getProject(m.caseStudy)?.tech?.join(" · ")}
                </p>
              )}
            </div>
          ))}
        </CvSection>

        {/* ————— other projects ————— */}
        <CvSection title="Other projects">
          <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
            {projects
              .filter((p) => !experienceSlugs.has(p.slug))
              .map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <span className="font-semibold text-ink">{p.title}</span>
                {" · "}
                {p.tagline}
                {p.tech && (
                  <span className="text-muted-dim"> ({p.tech.join(", ")})</span>
                )}
              </li>
            ))}
          </ul>
        </CvSection>

        {/* ————— education ————— */}
        <CvSection title="Education">
          {education.map((school, i) => (
            <div key={school.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-bold text-ink">
                  {school.org}{" "}
                  <span className="font-medium text-muted">· {school.program}</span>
                </h3>
                <p className="text-sm text-muted-dim">{school.period}</p>
              </div>
              {school.summary && (
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {school.summary}
                </p>
              )}
              {i === 0 && (
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Cursus projects: </span>
                  {cursus.join(", ")}.
                </p>
              )}
            </div>
          ))}
        </CvSection>

        {/* ————— skills ————— */}
        <CvSection title="Skills">
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2 print:grid-cols-2">
            {skills.map(({ group, items }) => (
              <div key={group} className="break-inside-avoid">
                <dt className="text-sm font-semibold text-ink">{group}</dt>
                <dd className="text-sm text-muted">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </CvSection>
      </article>
    </main>
  );
}

function CvSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-8 print:mt-5">
      <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
        <span aria-hidden="true" className="h-px w-6 bg-accent" />
        {title}
      </h2>
      <div className="mt-4 space-y-5 print:mt-2 print:space-y-3">{children}</div>
    </section>
  );
}
