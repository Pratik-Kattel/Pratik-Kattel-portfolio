import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "nepal_address & nepal_address_flutter | Published pub.dev Packages — Pratik Kattel",
  description:
    "Offline-first, zero-dependency Dart and Flutter monorepo providing comprehensive administrative division data, bilingual search, and cascading UI form controls for Nepal's provinces, districts, local levels, and wards.",
  keywords: [
    "nepal_address",
    "nepal_address_flutter",
    "flutter nepal address picker",
    "dart nepal address database",
    "nepal administrative divisions",
    "pub.dev nepal address",
    "pratik kattel packages",
    "flutter developer in nepal",
  ],
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    title: "nepal_address & nepal_address_flutter — Published pub.dev Packages",
    description:
      "Offline-first, zero-dependency Dart and Flutter monorepo providing administrative division data, bilingual search, and cascading address pickers for Nepal.",
    url: "https://pratikkattel.com.np/packages",
    siteName: "Pratik Kattel Portfolio",
    images: [
      {
        url: "/images/packages/pub_dev_flutter.png",
        width: 1917,
        height: 967,
        alt: "nepal_address_flutter package page on pub.dev",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "nepal_address & nepal_address_flutter | Dart & Flutter Packages",
    description:
      "Offline embedded database and cascading Flutter address pickers for Nepal.",
    images: ["/images/packages/pub_dev_flutter.png"],
    creator: "@pratikkattel",
  },
};

export default function PackagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
