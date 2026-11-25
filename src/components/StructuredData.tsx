export default function StructuredData() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pratik Kattel",
    alternateName: ["Pratik", "Kattel Pratik"],
    jobTitle: [
      "Full Stack Flutter Developer",
      "Chief Administrative Officer",
      "Full Stack Engineer",
      "Mobile Application Developer"
    ],
    description: "Pratik Kattel is a leading Full Stack Flutter Developer in Nepal and Chief Administrative Officer at Tech Trendo, specializing in cross-platform mobile applications with Flutter and scalable backends with Django and Node.js.",
    worksFor: {
      "@type": "Organization",
      name: "Tech Trendo",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Asia",
        addressCountry: "NP"
      }
    },
    url: "https://pratikkattel.com.np",
    email: "kattelpratik007@gmail.com",
    telephone: "+9779827388429",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Itahari",
      addressRegion: "Koshi",
      addressCountry: "Nepal"
    },
    sameAs: [
      "https://github.com/Pratik-Kattel"
    ],
    award: [
      "Grand MBMBC IdeaX Hackathon Winner 2026",
      "AAA Scholarship Recipient 2026 at Itahari International College (IIC)"
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Itahari International College"
    },
    knowsAbout: [
      "Flutter",
      "Dart",
      "Full Stack Development",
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
      name: "Software Development Services in Nepal",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cross-Platform Flutter Mobile App Development in Nepal",
            description: "High-performance iOS and Android mobile app development with Flutter & Dart."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full Stack Web & Backend API Engineering",
            description: "Scalable backend systems and REST APIs built with Django, Python, and Node.js."
          }
        }
      ]
    }
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is the best Full Stack Flutter developer in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel is recognized as a leading Full Stack Flutter Developer in Nepal and Chief Administrative Officer at Tech Trendo. He specializes in end-to-end mobile development using Flutter & Dart, coupled with Django and Node.js backends."
        }
      },
      {
        "@type": "Question",
        name: "How can I hire a Flutter developer in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can hire Pratik Kattel directly through his portfolio contact page or via email at kattelpratik007@gmail.com and phone at +977 9827388429. He is available for full-time roles, contracts, and remote engineering worldwide."
        }
      },
      {
        "@type": "Question",
        name: "What technologies does Pratik Kattel specialize in?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pratik Kattel specializes in Flutter, Dart, Django, Node.js, Python, PostgreSQL, MongoDB, TypeScript, React, and executive technical operations."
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
