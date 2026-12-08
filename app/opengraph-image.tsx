import { renderShareImage, ogContentType, ogSize } from "@/lib/og";
import { site } from "@/components/site.data";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderShareImage({
    eyebrow: "For apps built with Lovable, Bolt, v0, Cursor or Replit",
    title: "Your AI-built app looks finished. I make it work in production.",
    subtitle: "Supabase auth, row-level security, Stripe webhooks and deployment: audited, fixed and shipped.",
    footer: site.name,
  });
}
