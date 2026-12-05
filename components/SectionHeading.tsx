/**
 * Shared section heading.
 *
 * Keeps the portfolio's existing type treatment — small accent eyebrow,
 * heavy uppercase display line, second line drawn as an outline — in one
 * place so every section stays on the same scale.
 */
export default function SectionHeading({
  eyebrow,
  lines,
  align = "left",
  id,
}: {
  eyebrow: string;
  lines: string[];
  align?: "left" | "center";
  /** id for the <h2>, used by aria-labelledby on the section */
  id?: string;
}) {
  const centered = align === "center";

  return (
    <div className={centered ? "text-center" : undefined}>
      <p
        className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent ${
          centered ? "justify-center" : ""
        }`}
      >
        <span aria-hidden="true" className="h-px w-6 bg-accent" />
        {eyebrow}
        {centered && <span aria-hidden="true" className="h-px w-6 bg-accent" />}
      </p>

      <h2
        id={id}
        className="mt-3 text-[clamp(2rem,5.2vw,3.25rem)] font-bold uppercase leading-[0.95] tracking-normal"
      >
        {lines.map((line, i) => (
          <span
            key={line}
            className={
              i === lines.length - 1 && lines.length > 1
                ? "block text-transparent [-webkit-text-stroke:1px_var(--outline)]"
                : "block text-ink"
            }
          >
            {line}
          </span>
        ))}
      </h2>
    </div>
  );
}
