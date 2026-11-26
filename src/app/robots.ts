import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "cohere-ai",
          "OAI-SearchBot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://pratikkattel.com.np/sitemap.xml",
    host: "https://pratikkattel.com.np",
  };
}
