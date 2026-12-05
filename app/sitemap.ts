import type { MetadataRoute } from "next";
import { site } from "@/components/site.data";
import { projects } from "@/components/projects.data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/cv`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/education`, changeFrequency: "yearly", priority: 0.4 },
  ];
}
