import { ArrowRight, X } from "lucide-react";
import { auditMailto, builders, pains, steps } from "../founders.data";
import { site } from "../site.data";

/**
 * For founders who built with AI tools: the pain they recognise, then the
 * fix as three steps. Short by design; the depth comes on the call.
 */
export default function Founders() {
  const href = site.meetingUrl ?? auditMailto(site.email);
  return (
    <section
      id="founders"
      aria-labelledby="founders-title"
      className="border-t border-line"
    >
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-4 sm:pt-20 sm:pb-6">
        <p className="font-hand text-2xl text-accent sm:text-3xl">
          Built your app with AI?
        </p>
        <h2
          id="founders-title"
          className="headline mt-2 max-w-3xl text-[clamp(1.9rem,4vw,3rem)] text-ink"
        >
          It looks finished. <span className="highlight">The last 20%</span> is
          where it breaks.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Vibe-coded with {builders.slice(0, -1).join(", ")} or{" "}
          {builders.at(-1)} on Supabase and Next.js, and stuck before launch?
          The problems are almost always the same:
        </p>

        {/* the pain */}
        <ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {pains.map(({ symptom, cause }) => (
            <li key={symptom} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-danger/10 text-danger"
              >
                <X size={14} strokeWidth={3} />
              </span>
              <p className="text-[0.95rem] leading-relaxed">
                <span className="font-semibold text-ink">{symptom}</span>{" "}
                <span className="text-muted">{cause}</span>
              </p>
            </li>
          ))}
        </ul>

        {/* the fix */}
        <div className="mt-14 rounded-3xl bg-bg-elevated p-6 shadow-card ring-1 ring-line sm:p-10">
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            How I get it to production
          </h3>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {steps.map(({ title, body }, i) => (
              <li key={title}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-on-brand">
                  {i + 1}
                </span>
                <p className="mt-3 font-semibold text-ink">{title}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Backed by a production platform on Next.js, Supabase and
              PostgreSQL with three user roles, OWASP Top 10 security training,
              and current work on AI agents and an MCP server.
            </p>
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="cta group shrink-0 px-6 py-3.5 text-base"
            >
              Book an app audit
              <ArrowRight
                size={18}
                strokeWidth={2.4}
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
