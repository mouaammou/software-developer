import { renderShareImage, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/components/site.data";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderShareImage({
    eyebrow: site.role,
    title: "I build modern web applications, scalable backends and AI-powered products.",
    subtitle: "AI agents · school platform in daily use · AI SaaS with billing. Paris & remote.",
    footer: site.name,
  });
}
