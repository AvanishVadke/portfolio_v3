import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// Use your real domain in env: NEXT_PUBLIC_SITE_URL="https://avanishvadke.me"
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://avanishvadke.me";

export const metadata: Metadata = {
  title: "Avanish Vadke — Software Developer",
  description:
    "Official portfolio of Avanish Vadke — Software Developer specializing in MERN, React Native, and Android development. Explore my projects, skills, achievements, and journey in modern web development.",
  metadataBase: new URL(siteUrl),

  alternates: {
    canonical: siteUrl,
  },

  authors: [{ name: "Avanish Vadke", url: siteUrl }],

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

  themeColor: "#000000",

  icons: {
    icon: "/weblogo.png",
    shortcut: "/weblogo.png",
    apple: "/weblogo.png",
  },

  openGraph: {
    title: "Avanish Vadke — Software Developer",
    description:
      "Explore the portfolio of Avanish Vadke — MERN, React Native and Android Developer. A minimalist site featuring modern UI, animations, and curated projects.",
    url: siteUrl,
    siteName: "Avanish Vadke",
    images: [
      {
        url: `${siteUrl}/og_img.png`,
        width: 1200,
        height: 630,
        alt: "Avanish Vadke Portfolio — Software Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Avanish Vadke — Software Developer",
    description:
      "Portfolio of Avanish Vadke — MERN and React Native Developer. View projects, skills, achievements, and experience in modern web development.",
    creator: "@AvanisHCodes_",
    site: "@AvanisHCodes_",
    images: [`${siteUrl}/og_img.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${jetbrains.variable} antialiased bg-black text-white`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
