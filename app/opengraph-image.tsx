import { renderShareImage, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/components/site.data";

export const alt = `${site.name} — Full-Stack Software Engineer`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderShareImage({
    eyebrow: "Portfolio",
    title: "Full-stack products, shipped end to end",
    subtitle: `${site.status}. A school platform used daily, an AI SaaS with billing, bilingual sites in French and Arabic.`,
    footer: site.name,
  });
}
