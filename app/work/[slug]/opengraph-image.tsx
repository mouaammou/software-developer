import { renderShareImage, ogContentType, ogSize } from "@/lib/og";
import { getProject, projects } from "@/components/projects.data";
import { site } from "@/components/site.data";

export const alt = "Case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderShareImage({
    eyebrow: "Case study",
    title: project?.title ?? "Case study",
    subtitle: project?.summary ?? site.pitch,
    footer: site.name,
  });
}
