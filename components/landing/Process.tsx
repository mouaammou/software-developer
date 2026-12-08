import { Check, FileText } from "lucide-react";
import { steps } from "../offer.data";
import { cn } from "@/lib/utils";

/**
 * The three steps, beside a sample of the audit report itself: showing
 * the deliverable answers "what do I actually get?" before it's asked.
 */
export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div className="max-w-3xl">
        <p className="font-hand text-3xl text-accent">How it works</p>
        <h2
          id="process-title"
          className="headline mt-3 text-[clamp(2rem,4.6vw,3.4rem)] text-ink"
        >
          From &ldquo;it breaks&rdquo; to{" "}
          <span className="highlight">live and stable</span>, in three steps.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
          You always know what&apos;s wrong, what it costs to fix and what
          happens next, before any code changes.
        </p>
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <ol className="relative space-y-5">
          {steps.map((step, i) => (
            <li key={step.title} className="paper reveal relative rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold",
                    i === 0 ? "bg-brand text-on-brand" : "bg-ink text-on-ink",
                  )}
                >
                  {i + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-dim">
                  {step.label}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{step.body}</p>
              <ul className="mt-5 space-y-2.5">
                {step.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.95rem] text-ink">
                    <Check
                      size={18}
                      strokeWidth={2.6}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-hand text-xl text-muted">{step.note}</p>
            </li>
          ))}
        </ol>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <SampleReport />
        </div>
      </div>
    </section>
  );
}

const findings = [
  { sev: "Critical", area: "Security", text: "RLS disabled on profiles and invoices" },
  { sev: "Critical", area: "Payments", text: "Stripe webhook signature not verified" },
  { sev: "Critical", area: "Auth", text: "Session not refreshed in middleware: login loop" },
  { sev: "High", area: "Deploy", text: "Service-role key bundled into browser code" },
  { sev: "High", area: "Auth", text: "Password reset redirect not in allow list" },
  { sev: "Medium", area: "Database", text: "No index on orders.user_id" },
  { sev: "Medium", area: "Integrations", text: "Edge function errors swallowed, never logged" },
] as const;

const sevClass = {
  Critical: "bg-danger/10 text-danger",
  High: "bg-warn/10 text-warn",
  Medium: "bg-ink/5 text-muted",
} as const;

/** An illustrative report, labelled as a sample: not a real client's. */
function SampleReport() {
  return (
    <figure>
      <div className="relative">
      {/* the second sheet underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -bottom-3 top-6 -rotate-2 rounded-2xl border border-line bg-bg-elevated-2"
      />
      <div className="paper relative overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-on-ink">
              <FileText size={17} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">App audit report</p>
              <p className="text-xs text-muted-dim">yourapp.com · Supabase + Next.js</p>
            </div>
          </div>
          <span className="rounded-md bg-accent-2 px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-on-accent-2">
            Sample
          </span>
        </div>

        <div className="grid grid-cols-3 divide-x divide-line border-b border-line text-center">
          {[
            ["3", "Critical", "text-danger"],
            ["2", "High", "text-warn"],
            ["2", "Medium", "text-muted"],
          ].map(([n, label, color]) => (
            <div key={label} className="px-3 py-4">
              <p className={cn("text-2xl font-bold", color)}>{n}</p>
              <p className="text-xs font-medium text-muted-dim">{label}</p>
            </div>
          ))}
        </div>

        <ul className="divide-y divide-line">
          {findings.map((f, i) => (
            <li key={f.text} className="flex items-center gap-3 px-6 py-3.5">
              <span className="w-5 shrink-0 font-mono text-xs text-muted-dim">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "w-[4.6rem] shrink-0 rounded-md px-1.5 py-0.5 text-center text-[0.7rem] font-bold",
                  sevClass[f.sev],
                )}
              >
                {f.sev}
              </span>
              <span className="min-w-0 flex-1 text-sm font-medium text-ink">
                {f.text}
              </span>
              <span className="hidden shrink-0 font-mono text-[0.7rem] uppercase text-muted-dim sm:block">
                {f.area}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-4 bg-bg-elevated-2/60 px-6 py-4 text-sm">
          <span className="font-semibold text-ink">Fix plan + fixed quote</span>
          <span className="font-semibold text-accent">attached</span>
        </div>
      </div>
      </div>
      <figcaption className="mt-6 text-center font-hand text-xl text-muted">
        A sample of what you get: every issue, ranked, in plain words.
      </figcaption>
    </figure>
  );
}
