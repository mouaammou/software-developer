import Hero from "@/components/home/Hero";
import Work from "@/components/home/Work";
import About from "@/components/home/About";
import Founders from "@/components/home/Founders";
import Contact from "@/components/home/Contact";
import { site } from "@/components/site.data";
import { featuredProjects as projects } from "@/components/projects.data";
import { education } from "@/components/experience.data";

/**
 * schema.org: the person, and the projects as a list of their work, so
 * search engines can connect the site, the profiles and each case study.
 */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}/portrait.webp`,
    jobTitle: site.role,
    description: site.pitch,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    alumniOf: education.map((s) => ({ "@type": "EducationalOrganization", name: s.org })),
    sameAs: [site.github, site.linkedin],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Projects by ${site.name}`,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/work/${p.slug}`,
      name: p.title,
    })),
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        // escape "<" so no value can ever close the script tag early
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Work />
      <About />
      <Founders />
      <Contact />
    </main>
  );
}
