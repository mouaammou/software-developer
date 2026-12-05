import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import HolyGraph from "@/components/HolyGraph";
import { education } from "@/components/experience.data";
import { site } from "@/components/site.data";

export const metadata: Metadata = {
  title: "Education",
  description: `How ${site.name} learned to engineer: 42 Paris's peer-to-peer, project-based cursus, mapped project by project.`,
  alternates: { canonical: "/education" },
};

/**
 * The school side of the story, for whoever wants it: the peer-to-peer
 * model, the degrees, and the full cursus as the interactive Holy Graph.
 */
export default function EducationPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-6 pt-28 sm:pt-36">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          Back to experience
        </Link>

        <header className="mt-8 border-b border-line pb-12">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Education
          </p>
          <h1 className="mt-3 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-ink">
            Learning by shipping
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">
            42 has no teachers and no lectures. Each project is a spec and a
            deadline, and it only passes once other students have reviewed
            the code and defended it with you. That&apos;s where I learned to read
            specs closely, review code and explain my decisions.
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {education.map((school) => (
              <li
                key={school.id}
                className="rounded-[1.5rem] border border-line bg-bg-elevated p-6 sm:p-7"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted-dim">
                  {school.period}
                </p>
                <h2 className="mt-1.5 text-xl font-bold tracking-tight text-ink">
                  {school.org}
                </h2>
                <p className="mt-0.5 text-base font-medium text-accent">
                  {school.program}
                </p>
                {school.summary && (
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {school.summary}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </header>
      </div>

      <HolyGraph />
    </main>
  );
}
