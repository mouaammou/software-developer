import { ArrowRight } from "lucide-react";
import { auditHref } from "../site.data";
import { cn } from "@/lib/utils";

/**
 * The page's one call to action, repeated at every decision point with a
 * short line underneath that answers the doubt of that moment.
 */
export default function AuditCta({
  note,
  label = "Book your app audit",
  align = "start",
  className,
}: {
  note?: string;
  label?: string;
  align?: "start" | "center";
  className?: string;
}) {
  const external = auditHref.startsWith("http");
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <a
        href={auditHref}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="cta group px-7 py-4 text-base sm:text-lg"
      >
        {label}
        <ArrowRight
          size={19}
          strokeWidth={2.4}
          className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
        />
      </a>
      {note && (
        <p className="max-w-sm text-sm leading-relaxed text-muted">{note}</p>
      )}
    </div>
  );
}
