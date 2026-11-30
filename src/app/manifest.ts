import type { MetadataRoute } from "next";
import { NAP } from "@/lib/site";

// Web app manifest (PWA / install). Brand colors match the site.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: NAP.name,
    short_name: "Aesthetic Collective",
    description:
      "Med spa & wellness in West Des Moines, IA — Botox, fillers, laser, facials and wellness by ICU-trained nurses.",
    start_url: "/",
    display: "standalone",
    background_color: "#33342F",
    theme_color: "#33342F",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512", purpose: "any" },
    ],
  };
}
