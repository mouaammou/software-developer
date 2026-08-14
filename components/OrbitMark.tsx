/**
 * The Holy Graph's orbit-and-node language, reduced to a mark. Reused
 * sparingly as a signature — the nav logo, the footer, and one quiet
 * decorative placement in Contact — rather than repeated everywhere.
 */
export default function OrbitMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
    >
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1" />
      <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" />
      <circle cx="50" cy="8" r="5" fill="currentColor" />
      <circle cx="83" cy="65" r="4" fill="currentColor" />
      <circle cx="18" cy="68" r="3.5" fill="currentColor" />
    </svg>
  );
}
