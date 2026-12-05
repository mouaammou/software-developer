import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education, experience } from "./experience.data";

/**
 * Work history as a timeline, newest first. School is one card at the end:
 * the full cursus map lives on /education, for whoever wants the detail,
 * so it doesn't push the client work down the home page.
 */
export default function Experience() {
  const school = education[0];

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Experience"
            lines={["Where I've worked"]}
            id="experience-title"
          />
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">
            Startups and businesses, mostly remote, usually as the engineer
            who owns the product from spec to production.
          </p>
        </div>

        <div>
          <ol className="relative border-l border-transparent [border-image:linear-gradient(to_bottom,var(--accent),var(--line)_30%,var(--line)_80%,transparent)_1]">
            {experience.map((role, i) => (
              <li key={role.id} className="reveal relative pb-10 pl-8 last:pb-0 sm:pl-10">
                {/* timeline dot; the current role is filled */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-bg ${
                    i === 0
                      ? "bg-accent shadow-[0_0_16px_2px_var(--accent)] ring-4 ring-accent/20"
                      : "bg-muted-dim"
                  }`}
                />
                <p className="font-mono text-xs font-semibold tracking-wide text-muted-dim uppercase">
                  {role.period}
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-normal text-ink sm:text-2xl">
                  {role.org}
                </h3>
                <p className="mt-0.5 text-base font-medium text-accent">
                  {role.role}
                </p>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                  {role.summary}
                </p>
                {role.caseStudy && (
                  <Link
                    href={`/work/${role.caseStudy}`}
                    className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    Case study
                    <span className="sr-only">: {role.org}</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={2.25}
                      className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                    />
                  </Link>
                )}
              </li>
            ))}
          </ol>

          {school && (
            <div className="surface reveal mt-12 flex flex-col gap-5 rounded-[1.5rem] border border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-2 text-on-accent-2"
                >
                  <GraduationCap size={20} strokeWidth={2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-dim">
                    Education · {school.period}
                  </p>
                  <p className="mt-1 text-lg font-bold text-ink">
                    {school.org}{" "}
                    <span className="font-medium text-muted">
                      · peer-to-peer, every project peer-reviewed
                    </span>
                  </p>
                </div>
              </div>
              <Link
                href="/education"
                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink sm:self-auto"
              >
                Explore the cursus
                <ArrowRight
                  size={15}
                  strokeWidth={2.25}
                  className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
