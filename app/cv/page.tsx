import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import { site, skills } from "@/components/site.data";
import { projects } from "@/components/projects.data";
import { milestones } from "@/components/Curriculum";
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
export default function CvPage() {
  const school = milestones.find((m) => m.id === "school");
  const experience = milestones.filter((m) => m.id !== "school");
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
          <h1 className="text-4xl font-black uppercase tracking-tight text-ink sm:text-5xl print:text-3xl">
            {site.name}
          </h1>
          <p className="mt-2 text-lg font-semibold text-accent">
            Full-Stack Software Engineer
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <li>{site.location}</li>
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
            {site.pitch} {site.status}, looking for {site.lookingFor}.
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
                {m.description}
              </p>
            </div>
          ))}
        </CvSection>

        {/* ————— projects ————— */}
        <CvSection title="Selected projects">
          {projects.map((p) => (
            <div key={p.slug} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-bold text-ink">
                  {p.title}{" "}
                  <span className="font-medium text-muted">· {p.role}</span>
                </h3>
                {p.website && (
                  <a
                    href={p.website}
                    className="text-sm text-muted-dim hover:text-accent"
                  >
                    {host(p.website)}
                  </a>
                )}
              </div>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                {/* two per project in print, so the CV fits one page */}
                {p.highlights.slice(0, 3).map((h, i) => (
                  <li key={h} className={i === 2 ? "print:hidden" : undefined}>
                    {h}
                  </li>
                ))}
              </ul>
              {p.tech && (
                <p className="mt-1.5 text-xs font-medium text-muted-dim">
                  {p.tech.join(" · ")}
                </p>
              )}
            </div>
          ))}
        </CvSection>

        {/* ————— education ————— */}
        {school && (
          <CvSection title="Education">
            <div className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-bold text-ink">
                  {school.org}{" "}
                  <span className="font-medium text-muted">· {school.role}</span>
                </h3>
                <p className="text-sm text-muted-dim">{school.period}</p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {school.description}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-ink">Cursus projects: </span>
                {cursus.join(", ")}.
              </p>
            </div>
          </CvSection>
        )}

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
