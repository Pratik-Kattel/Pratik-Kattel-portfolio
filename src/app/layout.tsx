import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/index.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pratikkattel.com.np"),
  title: {
    default: "Pratik Kattel | Full Stack Flutter Developer in Nepal",
    template: "%s | Pratik Kattel — Full Stack Flutter Developer in Nepal",
  },
  description:
    "Pratik Kattel is a premier Full Stack Flutter Developer in Nepal and Chief Administrative Officer at Tech Trendo. Specializing in high-performance cross-platform iOS & Android mobile applications with Flutter, coupled with scalable backends in Django and Node.js. Available for full-time and contract opportunities.",
  keywords: [
    "Flutter developer in Nepal",
    "Full stack Flutter developer",
    "Flutter developer Nepal",
    "Hire Flutter developer in Nepal",
    "Best Flutter developer in Nepal",
    "Top Flutter developer Nepal",
    "Itahari Flutter developer",
    "Flutter developer Nepal",
    "Flutter developer Itahari",
    "Mobile app developer Nepal",
    "Full stack developer Nepal",
    "Flutter Dart developer",
    "Django developer Nepal",
    "Node.js developer Nepal",
    "Cross-platform mobile apps Nepal",
    "Chief Administrative Officer Tech Trendo",
    "Pratik Kattel",
    "Pratik Kattel portfolio",
  ],
  authors: [{ name: "Pratik Kattel", url: "https://github.com/Pratik-Kattel" }],
  creator: "Pratik Kattel",
  publisher: "Pratik Kattel",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pratik Kattel | Full Stack Flutter Developer in Nepal",
    description:
      "Looking for a top Full Stack Flutter Developer in Nepal? Explore Pratik Kattel's portfolio: cross-platform mobile apps (Flutter/Dart), robust backends (Django, Node.js), and verified work experience at Tech Trendo.",
    url: "https://pratikkattel.com.np",
    siteName: "Pratik Kattel — Full Stack Flutter Developer in Nepal",
    images: [
      {
        url: "/pratik.png",
        width: 800,
        height: 800,
        alt: "Pratik Kattel — Full Stack Flutter Developer in Nepal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Kattel | Full Stack Flutter Developer in Nepal",
    description:
      "Premier Full Stack Flutter Developer in Nepal & CAO at Tech Trendo. Specialized in Flutter, Django, Node.js, and mobile engineering.",
    images: ["/pratik.png"],
    creator: "@pratikkattel",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.svg",
    apple: "/pratik.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.variable} min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
