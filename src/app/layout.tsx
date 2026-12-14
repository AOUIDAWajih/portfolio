import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Instrument_Serif, DM_Serif_Display, Anton, Caveat, Cinzel_Decorative } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import DynamicFavicon from "@/components/ui/DynamicFavicon";
import CommandPalette from "@/components/ui/CommandPalette";
import ImageProtection from "@/components/ui/ImageProtection";
import SmoothScroll from "@/components/ui/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, NAME, ROLE, DESCRIPTION } from "@/lib/site";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const rawGoogleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  "8ErObVQ509QnnduIF3GExso8Dns7FTYI42bAZISKF7o";

const googleVerification = rawGoogleVerification
  ? rawGoogleVerification.replace(/^google-site-verification=/, "").trim()
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${NAME} | ${ROLE}`,
    template: `%s | ${NAME}`,
  },
  description: DESCRIPTION,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      en: "/",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicons/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
      { url: "/favicons/favicon-16x16.png?v=2", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  keywords: [
    "Wajih Aouida",
    "Wajih Aouida Data Scientist",
    "Wajih Aouida Paris",
    "Wajih Aouida MIASHS",
    "AOUIDAWajih",
    "Data Scientist Paris",
    "AI Engineer",
    "Machine Learning Engineer France",
    "RAG Engineer",
    "NLP Engineer",
    "LangChain Developer",
    "LLM Fine-tuning",
    "Python Data Scientist France",
    "Python FastAPI Developer",
    "Kaggle Medical Summarization",
    "Agentic AI RAG",
    "Emotion Detection CNN",
    "Mistral QLoRA",
    "Portfolio",
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  openGraph: {
    type: "profile",
    firstName: "Wajih",
    lastName: "Aouida",
    username: "AOUIDAWajih",
    url: SITE_URL,
    siteName: `${NAME} | Data Scientist`,
    title: `${NAME} | ${ROLE}`,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 1200,
        alt: `${NAME} - Data Scientist and AI Engineer`,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${NAME} | ${ROLE}`,
    description: DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image`],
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
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${dmSerif.variable} ${anton.variable} ${caveat.variable} ${cinzelDecorative.variable}`}>
      <body className={`${geist.className} noise-bg`}>
        {/* Google Tag Manager / Analytics */}
        <Script
          id="google-tag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            `,
          }}
        />
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WD3K4TFN"
          strategy="afterInteractive"
        />
        <MotionConfig reducedMotion="user">
            <SmoothScroll />
            <JsonLd />
            <DynamicFavicon />
            <CommandPalette />
            <ImageProtection />
            {children}
        </MotionConfig>
      </body>
    </html>
  );
}
