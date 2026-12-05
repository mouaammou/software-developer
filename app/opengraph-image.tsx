import { renderShareImage, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/components/site.data";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderShareImage({
    eyebrow: "Portfolio",
    title: "AI agents and full-stack products, shipped end to end",
    subtitle: `${site.role} · ${site.workMode}. AI agents with an MCP server, a school platform used daily, an AI SaaS with billing.`,
    footer: site.name,
  });
}
