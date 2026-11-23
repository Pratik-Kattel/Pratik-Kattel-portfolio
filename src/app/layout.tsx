import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/index.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { Toaster } from "@/components/ui/sonner";
import { PERSONAL_INFO } from "@/data/portfolioData";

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
    default: "Pratik Kattel | Chief Administrative Officer & Full Stack Engineer | Flutter & Django",
    template: "%s | Pratik Kattel — CAO & Full Stack Engineer",
  },
  description:
    "Official portfolio and career hub for Pratik Kattel — Chief Administrative Officer (CAO) at Tech Trendo & Full Stack Engineer. Specializing in Flutter mobile development, Django, Node.js, and technical leadership. Available for hire.",
  keywords: [
    "Pratik Kattel",
    "Chief Administrative Officer",
    "CAO",
    "Tech Trendo",
    "Full Stack Engineer",
    "Flutter Developer",
    "Flutter Developer Nepal",
    "Django Developer",
    "Node.js Developer",
    "Mobile App Developer Kathmandu",
    "Hire Flutter Developer",
    "Cross-platform Mobile Development",
    "Next.js Developer",
    "Software Engineer Portfolio",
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
    title: "Pratik Kattel | Chief Administrative Officer & Full Stack Engineer",
    description:
      "Explore the work, projects, and career progression of Pratik Kattel. Specializing in Flutter, Django, Node.js, and technical leadership. Available for high-impact opportunities.",
    url: "https://pratikkattel.com.np",
    siteName: "Pratik Kattel Portfolio & Career Hub",
    images: [
      {
        url: "/images/pratik.png",
        width: 800,
        height: 800,
        alt: "Pratik Kattel — Chief Administrative Officer & Full Stack Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Kattel | CAO & Full Stack Engineer",
    description:
      "Flutter & Django specialist, Chief Administrative Officer at Tech Trendo. Available for engineering & leadership roles.",
    images: ["/images/pratik.png"],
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
    icon: "/favicon.ico",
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
