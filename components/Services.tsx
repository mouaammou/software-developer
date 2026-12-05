import Link from "next/link";
import { ArrowRight, Bot, Layers, Workflow } from "lucide-react";
import SectionHeading from "./SectionHeading";

/**
 * What I can be hired for, and how an engagement runs. Every service points
 * at the case study that proves it, and every step is something the case
 * studies show I already do.
 */
const services = [
  {
    icon: Bot,
    title: "AI agents & LLM features",
    body: "Multi-step agents with tool use and structured outputs, MCP servers that connect them to real tools, and the error recovery that makes them hold up in production.",
    proof: { label: "AI Roblox game generator", slug: "ai-roblox-game-generator" },
  },
  {
    icon: Layers,
    title: "Full-stack SaaS",
    body: "Next.js and React apps on PostgreSQL or Supabase: role-based access, dashboards, subscriptions and billing, and third-party APIs integrated cleanly.",
    proof: { label: "Exchange Lab platform", slug: "exchange-lab-dashboard" },
  },
  {
    icon: Workflow,
    title: "Backend & data pipelines",
    body: "APIs, integrations and pipelines that collect, clean and structure data, with retries and fallbacks for sources you don't control.",
    proof: { label: "Wini AI pipeline", slug: "wini-ai-data-pipeline" },
  },
];

const steps = [
  {
    title: "Scope it",
    body: "We talk through the problem, then I write a short spec: what we build, what we don't, and how we'll know it works.",
  },
  {
    title: "Build in slices",
    body: "Small, working increments you can try, with written progress reports so you always know where things stand.",
  },
  {
    title: "Ship it properly",
    body: "Automated builds, tests and deploys with CI/CD. When something breaks, I trace it from the logs to the root cause.",
  },
  {
    title: "Hand it over",
    body: "Design notes and documentation, so your team can run and extend it without me.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-28"
    >
      <SectionHeading
        eyebrow="Working together"
        lines={["What I can build for you"]}
        id="services-title"
      />

      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {services.map(({ icon: Icon, title, body, proof }) => (
          <li
            key={title}
            className="flex flex-col rounded-[1.5rem] border border-line bg-bg-elevated p-7"
          >
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/12 text-accent"
            >
              <Icon size={21} strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">
              {title}
            </h3>
            <p className="mt-2.5 flex-1 text-base leading-relaxed text-muted">
              {body}
            </p>
            <Link
              href={`/work/${proof.slug}`}
              className="group mt-6 inline-flex items-center gap-1.5 border-t border-line pt-5 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              <span className="text-muted-dim">See it in:</span> {proof.label}
              <ArrowRight
                size={14}
                strokeWidth={2.25}
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-16 rounded-[1.75rem] bg-ink p-8 text-on-ink sm:p-12">
        <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-2">
          How I work
        </h3>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title}>
              <p className="font-mono text-sm font-semibold text-on-ink/50">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 text-lg font-bold">{step.title}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-on-ink/70">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
