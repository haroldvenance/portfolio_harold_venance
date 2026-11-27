import type { MetadataRoute } from "next";
import { profile } from "@/lib/i18n";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.fullName} — Portfolio`,
    short_name: "Harold",
    description: "Ingénieur logiciel & fondateur de Zalatech — Data/IA, sécurité applicative, blockchain.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f8ff",
    theme_color: "#2f6fd6",
    lang: "fr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
