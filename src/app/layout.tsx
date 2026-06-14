import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { OG_IMAGE_PATH, SITE_URL } from "@/lib/constants";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ro Must Go | Demand Ro Khanna Resign from CA-17",
    template: "%s | Ro Must Go",
  },
  description:
    "Ro Khanna built a $27 million fortune trading nuclear weapons, fossil fuels, and defense contractors while publicly crusading against them. Sign the petition to demand his resignation from CA-17.",
  applicationName: "Ro Must Go",
  authors: [{ name: "Americans for Opportunity", url: "https://opportunity.vote" }],
  creator: "Americans for Opportunity",
  publisher: "Americans for Opportunity",
  category: "Politics",
  keywords: [
    "Ro Khanna",
    "Ro Khanna resign",
    "CA-17",
    "California 17th district",
    "Ro Khanna hypocrisy",
    "Ro Khanna stock trades",
    "Ro Khanna petition",
    "Ro Must Go",
    "RoMustGo",
    "congressional financial disclosures",
    "Periodic Transaction Reports",
    "opposition research",
    "Progressive Caucus",
    "military industrial complex",
    "fossil fuel divestment",
  ],
  alternates: {
    canonical: SITE_URL,
    types: {
      "text/plain": [{ url: "/llms.txt", title: "LLM Context (llms.txt)" }],
    },
  },
  openGraph: {
    title: "Ro Must Go | Demand Ro Khanna Resign",
    description:
      "The progressive champion who traded nuclear weapons and fossil fuels while preaching against them. Sign the petition.",
    url: SITE_URL,
    siteName: "RoMustGo.com",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1600,
        height: 900,
        alt: "Ro Khanna — Ro Must Go",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ro Must Go | Demand Ro Khanna Resign",
    description:
      "He built a $27M fortune trading weapons & fossil fuels while crusading against them. Sign the petition.",
    images: [OG_IMAGE_PATH],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <head>
        <StructuredData />
        <link rel="author" href="https://opportunity.vote" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
