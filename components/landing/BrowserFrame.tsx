import Image from "next/image";
import { cn } from "@/lib/utils";

/** A real screenshot inside a plain browser window. */
export default function BrowserFrame({
  src,
  alt,
  url,
  width,
  height,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-float",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-bg-elevated-2/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto truncate rounded-md bg-bg-elevated px-3 py-0.5 text-xs font-medium text-muted">
          {url}
        </span>
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
    </figure>
  );
}
