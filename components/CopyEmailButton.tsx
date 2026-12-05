"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, mailto } from "./site.data";

/**
 * Copies the email address — the fastest path for someone writing from a
 * webmail tab, where a mailto: link opens the wrong app. Falls back to the
 * mailto: link if the clipboard isn't available (insecure context, denied).
 */
export default function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = mailto;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-bg px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink",
        className,
      )}
    >
      {copied ? (
        <Check size={15} strokeWidth={2.5} className="text-accent" />
      ) : (
        <Copy size={15} strokeWidth={2} />
      )}
      {copied ? "Copied" : "Copy email"}
      {/* announce the result; the visible label change alone is silent */}
      <span role="status" className="sr-only">
        {copied ? `${site.email} copied to the clipboard` : ""}
      </span>
    </button>
  );
}
