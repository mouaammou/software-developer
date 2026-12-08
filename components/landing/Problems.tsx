import { AlertTriangle, Wrench } from "lucide-react";
import AuditCta from "./AuditCta";
import { symptoms, type Symptom } from "../offer.data";
import { cn } from "@/lib/utils";

const severity: Record<Symptom["severity"], { label: string; className: string }> = {
  critical: { label: "Critical", className: "bg-danger/10 text-danger ring-danger/20" },
  high: { label: "High", className: "bg-warn/10 text-warn ring-warn/25" },
  medium: { label: "Medium", className: "bg-ink/5 text-muted ring-ink/10" },
};

/**
 * "Sound familiar?": what the founder sees, written like the error it is,
 * with the real cause underneath. Naming the cause is the proof of
 * expertise: it's what a founder can't get from the AI that built the app.
 */
export default function Problems() {
  return (
    <section
      id="problems"
      aria-labelledby="problems-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-hand text-3xl text-accent">Sound familiar?</p>
        <h2
          id="problems-title"
          className="headline mt-3 text-[clamp(2rem,4.6vw,3.4rem)] text-ink"
        >
          The AI got you 80% of the way.{" "}
          <span className="highlight">The last 20%</span> is where apps break.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          I see the same handful of problems in almost every AI-built app. Your
          app isn&apos;t unusually broken, and every one of these is fixable.
        </p>
      </div>

      <ul className="mt-16 grid gap-4 md:grid-cols-2">
        {symptoms.map((s) => (
          <li
            key={s.symptom}
            className="paper reveal flex flex-col rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-bold ring-1",
                  severity[s.severity].className,
                )}
              >
                <AlertTriangle size={12} strokeWidth={2.5} aria-hidden="true" />
                {severity[s.severity].label}
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-dim">
                {s.area}
              </span>
            </div>
            <p className="mt-4 text-lg font-semibold leading-snug text-ink sm:text-xl">
              &ldquo;{s.symptom}&rdquo;
            </p>
            <div className="mt-5 flex gap-3 border-t border-dashed border-line pt-4">
              <Wrench
                size={16}
                strokeWidth={2.2}
                aria-hidden="true"
                className="mt-1 shrink-0 text-accent"
              />
              <p className="text-[0.95rem] leading-relaxed text-muted">
                <span className="font-semibold text-ink">What&apos;s actually wrong: </span>
                {s.cause}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-16 max-w-2xl text-center">
        <p className="text-xl leading-relaxed text-muted sm:text-2xl">
          <span className="highlight font-semibold text-ink">
            You don&apos;t need to start over.
          </span>{" "}
          You need someone to find exactly what&apos;s broken, and fix it
          properly.
        </p>
        <AuditCta
          align="center"
          className="mt-8"
          note="The audit finds every one of these in your app, ranked by what to fix first."
        />
      </div>
    </section>
  );
}
