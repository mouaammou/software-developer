import Hero from "@/components/Hero";
import RecentWork from "@/components/RecentWork";
import Curriculum from "@/components/Curriculum";
import HolyGraph from "@/components/HolyGraph";
import OpenSource from "@/components/OpenSource";
import Contact from "@/components/Contact";
import { site } from "@/components/site.data";
import { milestones } from "@/components/Curriculum";

/** Re-fetch the GitHub stats in OpenSource at most once a day. */
export const revalidate = 86400;

/**
 * schema.org Person, so search engines can tie the site to the GitHub and
 * LinkedIn profiles. Every value comes from the data files.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/portrait.webp`,
  jobTitle: "Full-Stack Software Engineer",
  description: site.pitch,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.split(",")[0],
    addressCountry: "MA",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: milestones.find((m) => m.id === "school")?.org,
  },
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        // escape "<" so no value can ever close the script tag early
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <RecentWork />
      <Curriculum />
      <HolyGraph />
      <OpenSource />
      <Contact />
    </main>
  );
}
