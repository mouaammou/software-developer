import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cloud,
  GraduationCap,
  Lock,
  MonitorSmartphone,
  Server,
  type LucideIcon,
} from "lucide-react";
import { education, experience } from "../experience.data";
import { cvHref } from "../site.data";

/** What I work with: the short version, grouped the way clients think. */
const expertise: { area: string; items: string; icon: LucideIcon }[] = [
  { area: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS", icon: MonitorSmartphone },
  { area: "Backend", items: "Node.js, PostgreSQL, Supabase, REST, WebSockets", icon: Server },
  { area: "AI", items: "LLM APIs, AI agents, tool use, MCP servers", icon: Bot },
  { area: "Infra", items: "Docker, GitHub Actions, Vercel, Linux", icon: Cloud },
];

/** Two letters for a company tile, e.g. "Exchange Lab" → "EL". */
function monogram(org: string) {
  return org
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * Who I am on the left (it stays in view on wide screens), what I've
 * delivered on the right. Experience before education: real delivery is
 * what clients and recruiters look for.
 */
export default function About() {
  const school = education[0];
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-line bg-bg-elevated"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* ——— who ——— */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-hand text-2xl text-accent sm:text-3xl">About me</p>
          <h2
            id="about-title"
            className="headline mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] text-ink"
          >
            I take products from the first spec to{" "}
            <span className="highlight">production.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Full-stack engineer in Paris, working with startups and
            businesses, mostly remotely: the data model, the backend, the
            interface and the deployment. Lately, AI agents and the tools they
            use.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3">
            {expertise.map(({ area, items, icon: Icon }) => (
              <li key={area} className="rounded-2xl bg-bg p-3.5 ring-1 ring-line sm:p-4">
                <span className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/15 text-accent">
                    <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-ink">{area}</span>
                </span>
                <span className="mt-2.5 block text-[0.82rem] leading-relaxed text-muted sm:text-sm">{items}</span>
              </li>
            ))}
          </ul>

          <Link
            href={cvHref}
            className="group mt-8 inline-flex items-center gap-2 rounded-[0.85rem] px-5 py-3 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-ink"
          >
            View the full CV
            <ArrowUpRight
              size={16}
              strokeWidth={2.3}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ——— what I've delivered ——— */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-dim">
            Experience
          </h3>
          <ol className="relative mt-6">
            {/* the timeline rail */}
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-linear-to-b from-brand via-line to-transparent"
            />
            {experience.map((role, i) => {
              const current = i === 0;
              const confidential = role.org.startsWith("Confidential");
              const org = role.caseStudy ? (
                <Link href={`/work/${role.caseStudy}`} className="transition-colors hover:text-accent">
                  {role.org}
                </Link>
              ) : (
                role.org
              );
              return (
                <li key={role.id} className="reveal relative flex gap-5 pb-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      current
                        ? "bg-navy text-white shadow-[0_8px_24px_-8px_rgb(42_209_127/0.7)]"
                        : "border border-line bg-bg text-ink"
                    }`}
                  >
                    {confidential ? <Lock size={16} strokeWidth={2.2} /> : monogram(role.org)}
                  </span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-semibold text-ink">{org}</p>
                      <p className="flex items-center gap-2 text-sm tabular-nums text-muted-dim">
                        {current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-2 py-0.5 text-xs font-semibold text-accent">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                            Now
                          </span>
                        )}
                        {role.period}
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{role.role}</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/80">{role.short}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* education, kept compact */}
          <div className="mt-10 rounded-2xl bg-bg p-5 ring-1 ring-line sm:p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-2 text-on-accent-2">
                <GraduationCap size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-ink">Education</h3>
                <ul className="mt-3 space-y-3 text-sm">
                  {education.map((s) => (
                    <li key={s.id}>
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-medium text-ink">{s.org}</span>
                        <span className="tabular-nums text-muted-dim">{s.period}</span>
                      </span>
                      <span className="mt-0.5 block text-muted">{s.program}</span>
                    </li>
                  ))}
                </ul>
                {school && (
                  <Link
                    href="/education"
                    className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    Explore the {school.org.replace(" Paris", "")} cursus, project by project
                    <ArrowRight
                      size={14}
                      strokeWidth={2.3}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
