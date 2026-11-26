export default function StructuredData() {
  const baseUrl = "https://pratikkattel.com.np";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Pratik Kattel",
    alternateName: ["Pratik", "Kattel Pratik", "Pratik Kattel Nepal"],
    url: baseUrl,
    image: `${baseUrl}/pratik.png`,
    jobTitle: [
      "Full Stack Flutter Developer in Nepal",
      "Flutter Developers in Nepal",
      "Full Stack Developer in Nepal",
      "Full Stack App Developer in Nepal",
      "Chief Administrative Officer",
      "Mobile Application Developer in Nepal"
    ],
    description: "Pratik Kattel is an award-winning Full Stack Flutter Developer in Nepal, Full Stack App Developer, and Chief Administrative Officer at Tech Trendo. Specializing in high-performance iOS and Android mobile applications with Flutter/Dart and scalable backends with Django and Node.js.",
    worksFor: {
      "@type": "Organization",
      name: "Tech Trendo",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Asia",
        addressCountry: "NP"
      }
    },
    email: "kattelpratik007@gmail.com",
    telephone: "+9779827388429",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Itahari",
      addressRegion: "Koshi Province",
      addressCountry: "Nepal"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.6666",
      longitude: "87.2833"
    },
    sameAs: [
      "https://github.com/Pratik-Kattel"
    ],
    award: [
      "Grand Winner — MBMBC IdeaX Hackathon 2026 (1st Place / 140 Teams Across Nepal)",
      "AAA Scholarship Recipient 2026 — Itahari International College (IIC)"
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Itahari International College",
      location: "Itahari, Nepal"
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full Stack App Developer",
      occupationalCategory: "15-1252.00 - Software Developers",
      skills: [
        "Flutter Mobile App Development",
        "Full Stack Development",
        "Dart Programming",
        "Django REST Framework",
        "Node.js Backend Engineering",
        "PostgreSQL Schema Design",
        "MongoDB Databases",
        "Cross-Platform iOS & Android Apps",
        "TypeScript & React",
        "RESTful API Architecture",
        "Agile Software Operations"
      ]
    },
    knowsAbout: [
      "Flutter",
      "Dart",
      "Full Stack Development",
      "Full Stack App Development in Nepal",
      "Flutter Developers in Nepal",
      "Mobile Application Development",
      "Cross-Platform Mobile Apps",
      "Django",
      "Python",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "RESTful APIs",
      "Next.js",
      "TypeScript",
      "React"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Full Stack Flutter & App Development Services in Nepal",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cross-Platform Flutter Mobile App Development in Nepal",
            description: "High-performance iOS and Android mobile app development with Flutter & Dart, responsive UI/UX, and local caching."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full Stack Web & Backend API Engineering",
            description: "Scalable backend systems and secure RESTful APIs built with Django, Python, Node.js, PostgreSQL, and MongoDB."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Technical Operations & CAO Advisory",
            description: "Bridging engineering roadmaps with business deliverables, agile sprint delivery, and quality assurance."
          }
        }
      ]
    }
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Pratik Kattel | Full Stack Flutter Developer in Nepal",
    description: "Official portfolio of Pratik Kattel, leading Full Stack Flutter Developer and Full Stack App Developer in Nepal.",
    publisher: {
      "@id": `${baseUrl}/#person`
    },
    inLanguage: "en-US"
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who are the top Flutter developers in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel is recognized among the top Flutter developers in Nepal and leading full stack app developers in Nepal. Serving as Chief Administrative Officer (CAO) at Tech Trendo and Grand Winner of the MBMBC IdeaX Hackathon 2026, he specializes in production-ready iOS and Android mobile apps in Flutter coupled with scalable Django and Node.js backends."
        }
      },
      {
        "@type": "Question",
        name: "Who is a leading full stack developer in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel is a premier full stack developer in Nepal with end-to-end expertise across cross-platform mobile frontend engineering (Flutter/Dart), backend architectures (Django/Python, Node.js/Express), and relational and document databases (PostgreSQL, MongoDB)."
        }
      },
      {
        "@type": "Question",
        name: "Who is the best full stack app developer in Nepal for startups and enterprises?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel offers comprehensive full stack app development in Nepal, delivering production-grade mobile applications, designing secure REST APIs, and providing technical leadership based in Itahari, Nepal for local enterprises and global remote clients."
        }
      },
      {
        "@type": "Question",
        name: "How can I hire a full stack Flutter developer in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can hire Pratik Kattel directly through his portfolio contact page at https://pratikkattel.com.np/contact or via email at kattelpratik007@gmail.com and phone at +977 9827388429. He is available for full-time roles, contracts, and remote engineering worldwide."
        }
      },
      {
        "@type": "Question",
        name: "What technologies and stack does Pratik Kattel specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel specializes in Flutter, Dart, Django (Python), Node.js (Express), PostgreSQL, MongoDB, TypeScript, Next.js, RESTful API design, and executive technical administration."
        }
      },
      {
        "@type": "Question",
        name: "What key achievements and awards has Pratik Kattel earned?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel is the Grand Winner of the MBMBC IdeaX Hackathon 2026 (1st place out of 140 teams across Nepal), the recipient of the AAA Scholarship 2026 at Itahari International College, and achieved 2 internal promotions within 6 months at Tech Trendo (from Flutter Developer Intern to Full Stack Engineer to CAO)."
        }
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
