import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site, cvHref } from "../site.data";

/** One person, start to finish: no hand-off, no account manager. */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm">
          <Image
            src="/portrait.webp"
            alt={`Portrait of ${site.name}`}
            width={864}
            height={1080}
            sizes="(min-width: 1024px) 380px, 90vw"
            className="aspect-[4/5] w-full -rotate-2 rounded-3xl border-8 border-bg-elevated object-cover shadow-float"
          />
          <p className="absolute -right-2 -bottom-6 rotate-3 rounded-xl bg-bg-elevated px-5 py-3 font-hand text-2xl text-ink shadow-card sm:-right-8">
            Hi, I&apos;m Mouad
          </p>
        </div>

        <div>
          <p className="font-hand text-3xl text-accent">Who you work with</p>
          <h2
            id="about-title"
            className="headline mt-3 text-[clamp(2rem,4.6vw,3.4rem)] text-ink"
          >
            The person who audits your app{" "}
            <span className="highlight">is the person who fixes it.</span>
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m a full-stack engineer based in Paris, working remotely.
              I build with Next.js, Supabase and PostgreSQL every day, and
              right now I&apos;m building AI agents and an MCP server for an AI
              product.
            </p>
            <p>
              No agency, no account manager, no hand-off to a junior halfway
              through. You talk to me, I write down what I find, and I explain
              every decision in plain words, so you understand your own app
              better when we&apos;re done.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold">
            {[
              { href: cvHref, label: "My CV" },
              { href: site.linkedin, label: "LinkedIn" },
              { href: site.github, label: "GitHub" },
              { href: "/education", label: "How I trained" },
            ].map(({ href, label }) => (
              <li key={label}>
                <Link
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex items-center gap-1 text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {label}
                  {href.startsWith("http") && <ArrowUpRight size={15} strokeWidth={2.4} />}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
