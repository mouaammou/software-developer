import { Check, X } from "lucide-react";
import AuditCta from "./AuditCta";
import { auditPrice, auditScope, forYou, notForYou } from "../offer.data";

/**
 * The offer as a receipt: exactly what the audit covers, what comes out of
 * it, and what isn't included (a sales pitch). Then the honest filter of
 * who it's for, so the wrong people don't book.
 */
export default function AuditOffer() {
  return (
    <section
      id="audit"
      aria-labelledby="audit-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="font-hand text-3xl text-accent">Start here</p>
          <h2
            id="audit-title"
            className="headline mt-3 text-[clamp(2rem,4.6vw,3.4rem)] text-ink"
          >
            Everything that&apos;s wrong with your app,{" "}
            <span className="highlight">in writing.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            The audit is a fixed price, agreed before I start. You get a clear
            report and a fix plan, and you decide what happens next.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              "Know exactly what's broken, and what's putting user data at risk",
              "See what to fix first, ranked by impact on your users",
              "Get a fixed quote for the fixes, with no obligation",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-lg text-ink">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/20 text-accent">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <AuditCta
            className="mt-10"
            note="Worst case, you keep a written report of every problem in your app."
          />
        </div>

        <Receipt />
      </div>

      {/* ———— who it's for ———— */}
      <div className="mt-24 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className="paper reveal rounded-2xl p-7 sm:p-9">
          <h3 className="text-2xl font-bold tracking-tight text-ink">
            This is for you if&hellip;
          </h3>
          <ul className="mt-6 space-y-3.5">
            {forYou.map((t) => (
              <li key={t} className="flex gap-3 text-base text-ink sm:text-lg">
                <Check
                  size={20}
                  strokeWidth={2.6}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent"
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-2xl border border-dashed border-line p-7 sm:p-9">
          <h3 className="text-2xl font-bold tracking-tight text-ink">
            It&apos;s not for you if&hellip;
          </h3>
          <ul className="mt-6 space-y-3.5">
            {notForYou.map((t) => (
              <li key={t} className="flex gap-3 text-base text-muted sm:text-lg">
                <X
                  size={20}
                  strokeWidth={2.6}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-muted-dim"
                />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-hand text-2xl leading-snug text-muted">
            Not sure? Email me what&apos;s breaking and I&apos;ll tell you
            straight.
          </p>
        </div>
      </div>
    </section>
  );
}

/** zig-zag tear along the bottom edge */
const tear = {
  WebkitMask:
    "conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 22px 100%",
  mask: "conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / 22px 100%",
};

function Receipt() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        style={tear}
        className="relative rotate-1 bg-bg-elevated px-8 pt-9 pb-14 shadow-float"
      >
        <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-dim">
          Receipt
        </p>
        <p className="mt-2 text-center text-xl font-bold text-ink">1 × App audit</p>

        <ul className="mt-7 space-y-3 font-mono text-[0.8rem] text-ink">
          {auditScope.map((item) => (
            <Line key={item} label={item} value="✓" />
          ))}
        </ul>

        <div className="my-6 border-t border-dashed border-line" />

        <ul className="space-y-3 font-mono text-[0.8rem] text-ink">
          <Line label="Report, ranked by priority" value="included" />
          <Line label="Fix plan + fixed quote" value="included" />
          <Line label="A sales pitch" value="not included" muted />
        </ul>

        <div className="my-6 border-t border-dashed border-line" />

        <div className="flex items-end justify-between gap-4">
          <span className="text-base font-semibold text-ink">You pay</span>
          <span className="text-right">
            <span className="block text-2xl font-bold text-ink">
              {auditPrice ?? "Fixed price"}
            </span>
            <span className="text-xs text-muted-dim">agreed before I start</span>
          </span>
        </div>
      </div>

      {/* sticky note */}
      <p className="absolute -top-8 -right-3 w-36 rotate-6 bg-accent-2 px-4 py-4 font-hand text-2xl leading-tight text-on-accent-2 shadow-card sm:-right-10">
        Yours to keep, hire me or not
      </p>
    </div>
  );
}

function Line({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <li className="flex items-baseline gap-2">
      <span className={muted ? "text-muted-dim" : undefined}>{label}</span>
      <span aria-hidden="true" className="flex-1 border-b border-dotted border-line" />
      <span className={muted ? "text-muted-dim" : "font-semibold text-accent"}>{value}</span>
    </li>
  );
}
