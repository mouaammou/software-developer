import type { ComponentType, SVGProps } from "react";
import { ArrowRight } from "lucide-react";
import {
  AuditIcon,
  DeployIcon,
  ExposedDataIcon,
  FixIcon,
  LoginLoopIcon,
  OAuthIcon,
  PaymentIcon,
  RetainerIcon,
  SilentIcon,
} from "./FounderIcons";
import { auditMailto, builders, pains, steps, type PainIcon, type StepIcon } from "../founders.data";
import { site } from "../site.data";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const painIcons: Record<PainIcon, IconComponent> = {
  login: LoginLoopIcon,
  data: ExposedDataIcon,
  payment: PaymentIcon,
  deploy: DeployIcon,
  oauth: OAuthIcon,
  silent: SilentIcon,
};

const stepIcons: Record<StepIcon, IconComponent> = {
  audit: AuditIcon,
  fix: FixIcon,
  retainer: RetainerIcon,
};

/**
 * For founders with an AI-built app: problem, agitate, solve.
 * The 80/20 bar names the gap at a glance, the cards put a cost on each
 * failure, and the fix answers with what they get at every step.
 */
export default function Founders() {
  const href = site.meetingUrl ?? auditMailto(site.email);
  return (
    <section id="founders" aria-labelledby="founders-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-4 sm:pt-20 sm:pb-6">
        {/* ——— problem ——— */}
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="font-hand text-2xl text-accent sm:text-3xl">Built your app with AI?</p>
            <h2
              id="founders-title"
              className="headline mt-2 text-[clamp(2rem,4.2vw,3.1rem)] text-ink"
            >
              It looks finished.{" "}
              <span className="highlight">Then real users arrive.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {builders.slice(0, -1).join(", ")} or {builders.at(-1)} got you a
              working demo in days. Getting it to hold up in production is the
              part nobody prompts for.
            </p>
          </div>
          <GapBar />
        </div>

        {/* ——— agitate ——— */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map(({ icon, cost, symptom, cause }) => {
            const Icon = painIcons[icon];
            return (
              <li
                key={symptom}
                className="reveal group rounded-2xl bg-bg-elevated p-6 shadow-card ring-1 ring-line transition-shadow duration-300 hover:shadow-float"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-bg text-ink ring-1 ring-line">
                    <Icon className="h-11 w-11" />
                  </span>
                  <span className="rounded-full bg-danger/8 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-danger">
                    {cost}
                  </span>
                </div>
                <p className="mt-5 text-lg font-semibold leading-snug text-ink">{symptom}</p>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{cause}</p>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-12 max-w-3xl text-center text-xl leading-relaxed text-muted sm:text-2xl">
          And every time you ask the AI to fix one thing,{" "}
          <span className="font-semibold text-ink">it breaks two others.</span>
        </p>

        {/* ——— solve ——— */}
        <div className="mt-14 overflow-hidden rounded-[2rem] bg-bg-elevated shadow-card ring-1 ring-line">
          <div className="px-6 pt-10 sm:px-12 sm:pt-12">
            <p className="font-hand text-2xl text-accent sm:text-3xl">The good news</p>
            <h3 className="headline mt-1 max-w-2xl text-[clamp(1.6rem,3.2vw,2.4rem)] text-ink">
              You don&apos;t need to start over. You need the last 20% done
              properly.
            </h3>
          </div>

          <ol className="mt-10 grid gap-px bg-line md:grid-cols-3">
            {steps.map(({ icon, title, body, get }, i) => {
              const Icon = stepIcons[icon];
              return (
                <li key={title} className="flex flex-col bg-bg-elevated px-6 py-8 sm:px-10">
                  <div className="flex items-center gap-3">
                    <Icon className="h-11 w-11 text-ink" />
                    <span className="text-sm font-semibold text-muted-dim">Step {i + 1}</span>
                  </div>
                  <p className="mt-4 text-lg font-semibold text-ink">{title}</p>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{body}</p>
                  <p className="mt-5 rounded-xl bg-brand/12 px-4 py-3 text-sm leading-relaxed text-ink">
                    <span className="font-semibold text-accent">You get: </span>
                    {get}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col gap-6 bg-bg px-6 py-8 sm:px-12 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              <span className="font-semibold text-ink">The audit report is yours to keep, whether you hire me or not.</span>{" "}
              Backed by a production platform on Next.js, Supabase and
              PostgreSQL with three user roles, OWASP Top 10 security training,
              and current work on AI agents and MCP.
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

/**
 * The 80/20 gap as a picture: the part the AI built, and the hatched part
 * where production problems live.
 */
function GapBar() {
  return (
    <figure className="rounded-2xl bg-bg-elevated p-6 shadow-card ring-1 ring-line">
      <svg viewBox="0 0 400 96" className="w-full" role="img" aria-label="80% built with AI tools, the last 20% is where apps break: auth, security, payments and deployment">
        <defs>
          <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="7" height="7" fill="var(--danger)" fillOpacity="0.1" />
            <line x1="0" y1="0" x2="0" y2="7" stroke="var(--danger)" strokeWidth="2.2" strokeOpacity="0.55" />
          </pattern>
          <linearGradient id="built" x1="0" x2="1">
            <stop offset="0" stopColor="var(--brand)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--brand)" />
          </linearGradient>
        </defs>

        <text x="0" y="14" fontSize="12" fontWeight="600" fill="var(--muted)">
          Built with AI
        </text>
        <text x="320" y="14" fontSize="12" fontWeight="700" fill="var(--danger)">
          Production
        </text>

        <rect x="0" y="26" width="400" height="26" rx="13" fill="var(--bg-elevated-2)" />
        <rect x="0" y="26" width="316" height="26" rx="13" fill="url(#built)" />
        <rect x="320" y="26" width="80" height="26" rx="13" fill="url(#hatch)" stroke="var(--danger)" strokeOpacity="0.5" />

        <text x="14" y="43.5" fontSize="12" fontWeight="700" fill="var(--on-brand)">
          80%
        </text>
        <text x="360" y="43.5" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--danger)">
          20%
        </text>

        <text x="0" y="78" fontSize="11.5" fill="var(--muted-dim)">
          Screens, flows, a working demo
        </text>
        <text x="400" y="78" textAnchor="end" fontSize="11.5" fill="var(--muted-dim)">
          Auth · RLS · payments · deploy
        </text>
      </svg>
    </figure>
  );
}
