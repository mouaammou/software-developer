import { cn } from "@/lib/utils";
import { InteractiveGridPattern } from "@/registry/magicui/interactive-grid-pattern";

/**
 * Decorative hero background: a brand wash under an interactive grid.
 *
 * The grid layer is deliberately oversized (200% tall, pulled up by half the
 * section) because `skew-y-12` rotates its corners inward — a layer matching
 * the section exactly would leave bare wedges at the top and bottom.
 */
export default function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden"
    >
      <div className="hero-glow absolute inset-0" />

      <InteractiveGridPattern
        className={cn(
          "inset-x-0 -top-1/2 h-[200%] skew-y-12",
          "[mask-image:radial-gradient(75%_45%_at_50%_50%,white,transparent)]",
        )}
      />
    </div>
  );
}
