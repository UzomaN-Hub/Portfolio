import { companies, projects, seo } from "@/lib/data";
import { education, profile, SITE_URL } from "@/lib/site";

const id = (frag: string) => `${SITE_URL}/#${frag}`;

export function JsonLd() {
  const person = id("person");
  const graph = [
    {
      "@type": "Person",
      "@id": person,
      name: profile.name,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/uzoma.jpg`,
      jobTitle: seo.jobTitle,
      description: seo.description,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressCountry: "NG" },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: seo.knowsAbout,
      worksFor: companies.map((c) => ({ "@id": id(c.name.split(" ")[0].toLowerCase()) })),
      alumniOf: education
        .filter((e) => e.org.includes("Institute") || e.org.includes("University"))
        .map((e) => ({ "@type": "EducationalOrganization", name: e.org })),
    },
    ...companies.map((c) => ({
      "@type": "Organization",
      "@id": id(c.name.split(" ")[0].toLowerCase()),
      name: c.name,
      description: c.description,
      foundingDate: c.since,
      founder: { "@id": person },
    })),
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: `${SITE_URL}/`,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": person },
    },
    {
      "@type": "ProfilePage",
      "@id": id("profile"),
      url: `${SITE_URL}/`,
      name: seo.title,
      dateModified: seo.lastModified,
      isPartOf: { "@id": id("website") },
      mainEntity: { "@id": person },
    },
    ...projects.map((p) => ({
      "@type": "SoftwareSourceCode",
      name: p.name,
      description: p.summary,
      url: p.demo,
      codeRepository: p.github,
      programmingLanguage: p.stack.slice(0, 3),
      author: { "@id": person },
    })),
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
