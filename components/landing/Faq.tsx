import { Plus } from "lucide-react";
import { faqs } from "../offer.data";

/** Native <details>: keyboard and screen-reader friendly with no script. */
export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto max-w-3xl px-6 py-24 sm:py-32"
    >
      <div className="text-center">
        <p className="font-hand text-3xl text-accent">Questions</p>
        <h2
          id="faq-title"
          className="headline mt-3 text-[clamp(2rem,4.6vw,3.25rem)] text-ink"
        >
          Before you book
        </h2>
      </div>
      <div className="mt-12 space-y-3">
        {faqs.map(({ q, a }) => (
          <details
            key={q}
            className="paper group rounded-2xl px-6 open:pb-6 sm:px-7"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {q}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-elevated-2 transition-transform duration-200 group-open:rotate-45">
                <Plus size={16} strokeWidth={2.5} aria-hidden="true" />
              </span>
            </summary>
            <p className="max-w-2xl text-base leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
