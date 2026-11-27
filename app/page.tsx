import Portfolio from "@/components/Portfolio";
import { profile, dictionaries } from "@/lib/i18n";

const fr = dictionaries.fr;

// Données structurées (schema.org) : aident Google à relier la personne, l'entreprise et le site.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: `${profile.fullName} — Portfolio`,
      description: fr.meta.description,
      inLanguage: ["fr-FR", "en"],
      publisher: { "@id": `${profile.siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/#profile`,
      url: profile.siteUrl,
      name: fr.meta.title,
      isPartOf: { "@id": `${profile.siteUrl}/#website` },
      mainEntity: { "@id": `${profile.siteUrl}/#person` },
      dateModified: "2026-11-26",
    },
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: "Harold MBOUMBA-DZUCHEU",
      alternateName: ["MBOUMBA-DZUCHEU Harold", "Harold Mboumba"],
      url: profile.siteUrl,
      image: `${profile.siteUrl}/og-image.jpg`,
      jobTitle: "Ingénieur logiciel & fondateur de Zalatech",
      description: fr.meta.description,
      address: { "@type": "PostalAddress", addressLocality: "Brazzaville", addressCountry: "CG" },
      worksFor: { "@id": `${profile.company.url}/#organization` },
      knowsAbout: ["Intelligence artificielle", "LLM", "RAG", "Blockchain", "Smart contracts", "Sécurité applicative", "Business intelligence", "Data", "Développement logiciel"],
      sameAs: [profile.github.url, profile.linkedin.url, profile.company.url],
    },
    {
      "@type": "Organization",
      "@id": `${profile.company.url}/#organization`,
      name: profile.company.name,
      url: profile.company.url,
      logo: `${profile.siteUrl}/zala.png`,
      foundingDate: String(profile.company.foundedYear),
      founder: { "@id": `${profile.siteUrl}/#person` },
      description: fr.company.lead,
      makesOffer: fr.company.items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title, description: i.text } })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Portfolio />
    </>
  );
}
