import Hero from "@/components/landing/Hero";
import Problems from "@/components/landing/Problems";
import RlsWarning from "@/components/landing/RlsWarning";
import Process from "@/components/landing/Process";
import AuditOffer from "@/components/landing/AuditOffer";
import Proof from "@/components/landing/Proof";
import About from "@/components/landing/About";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import { site } from "@/components/site.data";
import { faqs } from "@/components/offer.data";

/**
 * schema.org: the person, the service they sell, and the FAQ, so search
 * results can show the offer and the answers directly.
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
    sameAs: [site.github, site.linkedin],
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${site.name}: AI-built app audit & fixes`,
    url: site.url,
    description: site.pitch,
    areaServed: "Worldwide",
    serviceType: [
      "Supabase security audit",
      "Row-level security (RLS) policies",
      "Supabase auth fixes",
      "Stripe webhook integration",
      "Next.js production deployment",
    ],
    provider: { "@type": "Person", name: site.name },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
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
      <Problems />
      <RlsWarning />
      <Process />
      <AuditOffer />
      <Proof />
      <About />
      <Faq />
      <FinalCta />
    </main>
  );
}
