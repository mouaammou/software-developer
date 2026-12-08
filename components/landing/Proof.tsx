import Link from "next/link";
import { ArrowRight, Bot, CreditCard, ShieldCheck } from "lucide-react";
import BrowserFrame from "./BrowserFrame";

/**
 * Real proof only: a production platform on the exact stack the audience
 * uses, the security training behind the RLS work, and current AI work.
 */
const more = [
  {
    icon: ShieldCheck,
    title: "Security-trained",
    body: "Trained in the OWASP Top 10 at 42 Paris: SQL injection, XSS, broken authentication, found and exploited on purpose, then fixed.",
    link: null,
  },
  {
    icon: CreditCard,
    title: "SaaS billing on Supabase",
    body: "Codro: an AI SaaS with accounts, subscription plans, automated billing and real-time usage limits.",
    link: { href: "/work/codro-ai-theme-generator", label: "Codro case study" },
  },
  {
    icon: Bot,
    title: "Building AI agents now",
    body: "Currently building AI agents and an MCP server for an AI product, for when you're ready to add AI features.",
    link: { href: "/work/ai-roblox-game-generator", label: "About this work" },
  },
];

export default function Proof() {
  return (
    <section
      id="proof"
      aria-labelledby="proof-title"
      className="border-y border-line bg-bg-elevated"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-hand text-3xl text-accent">Proof, not promises</p>
          <h2
            id="proof-title"
            className="headline mt-3 text-[clamp(2rem,4.6vw,3.4rem)] text-ink"
          >
            I build on your stack, <span className="highlight">in production.</span>
          </h2>
        </div>

        <article className="reveal mt-16 grid items-center gap-10 rounded-3xl border border-line bg-bg p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Exchange Lab · in daily use
            </p>
            <h3 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
              A school platform on Next.js, Supabase and PostgreSQL, with
              three user roles.
            </h3>
            <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted">
              <li>
                <span className="font-semibold text-ink">Role-based access</span>{" "}
                for students, teachers and admins: each sees only what they
                should.
              </li>
              <li>
                <span className="font-semibold text-ink">PostgreSQL schema</span>{" "}
                designed from scratch, with real-time statistics dashboards on
                top.
              </li>
              <li>
                <span className="font-semibold text-ink">Moodle API sync</span>{" "}
                that replaced manual enrolment, built from requirements
                gathered with the school.
              </li>
            </ul>
            <Link
              href="/work/exchange-lab-dashboard"
              className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
            >
              Read the case study
              <ArrowRight
                size={17}
                strokeWidth={2.4}
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
          <BrowserFrame
            src="/projects/project-4/1.webp"
            alt="Exchange Lab admin dashboard with live statistics on students, teachers, leads and classes"
            url="Operations Center · Admin"
            width={1904}
            height={968}
            sizes="(min-width: 1024px) 600px, 92vw"
          />
        </article>

        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {more.map(({ icon: Icon, title, body, link }) => (
            <li
              key={title}
              className="reveal flex flex-col rounded-3xl border border-line bg-bg p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-on-ink">
                <Icon size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-muted">{body}</p>
              {link && (
                <Link
                  href={link.href}
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowRight
                    size={14}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
