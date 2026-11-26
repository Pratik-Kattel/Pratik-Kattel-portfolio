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
    default: "Pratik Kattel | Full Stack Flutter Developer in Nepal | App Developer",
    template: "%s | Pratik Kattel — Full Stack Flutter Developer in Nepal",
  },
  description:
    "Pratik Kattel is a top Full Stack Flutter Developer in Nepal and full stack app developer, currently serving as Chief Administrative Officer at Tech Trendo. Specializing in high-performance iOS & Android mobile apps (Flutter/Dart) and scalable backends (Django, Node.js). Available for full-time, contract, and global remote opportunities.",
  keywords: [
    "flutter developers in nepal",
    "flutter developer in nepal",
    "full stack developer in nepal",
    "full stack app developer in nepal",
    "best flutter developer in nepal",
    "top flutter developers nepal",
    "mobile app developer in nepal",
    "mobile app developers in nepal",
    "hire flutter developer in nepal",
    "hire full stack developer nepal",
    "flutter dart developer nepal",
    "django developer nepal",
    "node.js developer nepal",
    "cross-platform mobile apps nepal",
    "itahari flutter developer",
    "koshi province flutter developer",
    "tech trendo cao pratik kattel",
    "pratik kattel",
    "pratik kattel portfolio",
    "app developer nepal",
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
