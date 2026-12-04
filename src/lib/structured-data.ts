import type { Project } from "@/data/projects";
import { site } from "@/data/site";

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        alternateName: [site.fullName, site.nameAr],
        jobTitle: site.role,
        description: site.description,
        url: site.url,
        image: `${site.url}${site.portrait.src}`,
        email: site.contactEmail,
        telephone: site.whatsapp.display,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mukalla",
          addressRegion: "Hadhramout",
          addressCountry: "YE",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Sheba University",
        },
        sameAs: [site.githubUrl, site.linkedinUrl],
        knowsAbout: [
          "React.js",
          "Next.js",
          "TypeScript",
          "Vite",
          "ASP.NET Core",
          "NestJS",
          "Enterprise ERP Systems",
          "UI/UX Web Design",
          "Technical SEO",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        description: site.description,
        mainEntity: { "@id": `${site.url}/#person` },
        isPartOf: { "@id": `${site.url}/#website` },
      },
    ],
  };
}

export function buildProjectJsonLd(project: Project): Record<string, unknown> {
  const projectUrl = `${site.url}/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#case-study`,
        name: project.name,
        headline: `${project.name} — ${project.category}`,
        description: project.summary,
        url: projectUrl,
        author: {
          "@id": `${site.url}/#person`,
          "@type": "Person",
          name: site.name,
          url: site.url,
        },
        keywords: project.stack.join(", "),
        genre: project.category,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Work",
            item: `${site.url}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
