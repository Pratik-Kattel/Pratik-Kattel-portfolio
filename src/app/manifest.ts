import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pratik Kattel — Portfolio & Career Hub",
    short_name: "Pratik Kattel",
    description: "Chief Administrative Officer at Tech Trendo & Full Stack Engineer specializing in Flutter & Django.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0f19",
    theme_color: "#00d2ff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/images/pratik.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/pratik.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
