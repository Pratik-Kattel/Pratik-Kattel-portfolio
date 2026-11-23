import { PERSONAL_INFO, WORK_EXPERIENCES, SKILL_CATEGORIES } from "@/data/portfolioData";

export default function StructuredData() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    alternateName: "Pratik Kattel",
    jobTitle: [
      "Chief Administrative Officer",
      "Full Stack Engineer",
      "Flutter Developer",
      "Software Engineer"
    ],
    worksFor: {
      "@type": "Organization",
      name: "Tech Trendo",
      url: "https://techtrendo.com"
    },
    description: PERSONAL_INFO.bio,
    email: PERSONAL_INFO.email,
    telephone: PERSONAL_INFO.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "Nepal"
    },
    url: "https://pratikkattel.com.np",
    sameAs: [
      PERSONAL_INFO.github,
      PERSONAL_INFO.linkedin
    ],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Django",
      "Python",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Mobile App Development",
      "Executive Leadership",
      "Operations Management"
    ]
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Pratik Kattel Portfolio & Career Hub",
    url: "https://pratikkattel.com.np",
    description: "Official portfolio, work experience, and job search hub for Pratik Kattel — CAO & Full Stack Engineer.",
    author: {
      "@type": "Person",
      name: PERSONAL_INFO.name
    }
  };

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://pratikkattel.com.np"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Experience",
        item: "https://pratikkattel.com.np/experience"
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Projects",
        item: "https://pratikkattel.com.np/projects"
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Jobs & Career",
        item: "https://pratikkattel.com.np/jobs"
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Contact",
        item: "https://pratikkattel.com.np/contact"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
    </>
  );
}
