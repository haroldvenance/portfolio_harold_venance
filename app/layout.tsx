import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { PreferencesProvider } from "@/components/Preferences";
import { dictionaries, profile, STORAGE_KEYS } from "@/lib/i18n";

const fr = dictionaries.fr;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: fr.meta.title,
  description: fr.meta.description,
  applicationName: `${profile.fullName} — Portfolio`,
  authors: [{ name: profile.fullName, url: profile.siteUrl }],
  creator: profile.fullName,
  publisher: profile.company.name,
  keywords: [
    "Harold MBOUMBA-DZUCHEU", "Mboumba Harold", "ingénieur logiciel", "développeur blockchain",
    "Zalatech", "fondateur Zalatech", "intelligence artificielle", "IA", "LLM", "RAG",
    "business intelligence", "BI", "data", "sécurité applicative", "smart contracts",
    "Solidity", "Python", "développement logiciel", "Brazzaville", "Congo",
    "software engineer", "blockchain developer", "portfolio",
  ],
  alternates: { canonical: "/" },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.fullName} — Portfolio`,
    title: fr.meta.title,
    description: fr.meta.description,
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    firstName: "Harold",
    lastName: "MBOUMBA-DZUCHEU",
    images: [{ url: "/og-image.jpg", width: 1200, height: 628, alt: "Harold MBOUMBA-DZUCHEU — Ingénieur logiciel, Data/IA, Sécurité & Blockchain" }],
  },
  twitter: {
    card: "summary_large_image",
    title: fr.meta.title,
    description: fr.meta.description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#060a18" },
  ],
  colorScheme: "light dark",
};

// Applique thème et langue AVANT le premier affichage (pas de flash).
// Langue : uniquement la préférence enregistrée, sinon français (cohérent avec le HTML indexé).
const initScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.theme)}),l=localStorage.getItem(${JSON.stringify(STORAGE_KEYS.lang)});if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.setAttribute("data-theme",t);d.style.colorScheme=t;if(l==="en"||l==="fr"){d.setAttribute("lang",l)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
