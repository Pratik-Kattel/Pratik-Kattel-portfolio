export default function StructuredData() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pratik Kattel",
    jobTitle: [
      "Chief Administrative Officer",
      "Full Stack Engineer",
      "Flutter Developer"
    ],
    worksFor: {
      "@type": "Organization",
      name: "Tech Trendo"
    },
    url: "https://pratikkattel.com.np",
    email: "kattelpratik007@gmail.com",
    telephone: "+9779827388429",
    sameAs: [
      "https://github.com/Pratik-Kattel"
    ],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Django",
      "Node.js",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "Mobile App Development",
      "Full Stack Development"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
    />
  );
}
