import type { MetadataRoute } from "next";

// Served at /manifest.webmanifest and linked site-wide from the root layout,
// so any page can be installed. However installed, the app opens at
// `start_url` (/sahu) — a full-screen Sahu Bhai that works for everyone.
// /app is the shareable "get the app" landing page.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/sahu",
    name: "Glideinbir AI",
    short_name: "Glideinbir",
    description:
      "Glideinbir AI — your paragliding and Bir Billing trip assistant. Ask about flights, courses, stays and travel from your phone.",
    start_url: "/sahu",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ff6a00",
    icons: [
      { src: "/sahu-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/sahu-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/sahu-icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
