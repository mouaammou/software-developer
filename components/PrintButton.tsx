"use client";

import { Download } from "lucide-react";

/** "Save as PDF" is the print dialog's destination in every modern browser. */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-on-ink transition-colors duration-200 hover:bg-accent hover:text-on-accent print:hidden"
    >
      <Download size={16} strokeWidth={2.25} />
      Download PDF
    </button>
  );
}
