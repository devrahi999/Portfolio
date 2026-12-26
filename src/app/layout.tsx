import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { profile } from "@/data/profile";
import ThemeProvider from "@/components/providers/ThemeProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import PageCurtain from "@/components/ui/PageCurtain";
import GlobalParticles from "@/components/ui/GlobalParticles";
import Navbar from "@/components/layout/Navbar";
import ScrollStageMount from "@/components/three/ScrollStageMount";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rahirahman.site";

const defaultTitle =
  "Rahi Rahman — Independent Software Developer | Mobile Apps & Full-Stack Web";

const description =
  "Rahi Rahman builds native Android (Kotlin), Flutter apps, and Next.js full-stack web platforms from Bangladesh — creator of TeamOPS, Wearix, NearWaves, and ShareLy.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s — Rahi Rahman",
  },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  keywords: [
    "Rahi Rahman",
    "Md Rahi Rahman",
    "Independent Software Developer",
    "Software Developer Bangladesh",
    "Android Developer",
    "Kotlin Developer",
    "Flutter Developer",
    "Dart",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Firebase",
    "Full-Stack Developer",
    "Mobile App Developer",
    "Mobile App Architecture",
    "TeamOPS",
    "Wearix",
    "NearWaves",
    "ShareLy",
    "Free Fire Esports",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  },
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: defaultTitle,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  profile.theme.storageKey,
)});if(t==="light"){document.documentElement.dataset.theme="light";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal],[data-reveal-line],[data-reveal-clip]{opacity:1!important;transform:none!important;clip-path:none!important}[data-portrait-img]{opacity:1!important}[data-manifesto-word]{opacity:1!important;color:var(--fg)!important}[data-manifesto-word][data-accent="true"]{color:var(--accent)!important}[data-process-fill]{transform:scaleY(1)!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh bg-bg font-sans text-fg antialiased">
        <ThemeProvider>
          <SmoothScroll>
            <PageCurtain />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-accent"
            >
              Skip to content
            </a>
            <Navbar />
            <GlobalParticles />
            <ScrollStageMount />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
