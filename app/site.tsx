import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "./components/SmoothScroll";
import { profile, siteUrl } from "./data";
import { translator, type Lang } from "./translations";

// Shared by the English (app/(en)) and Khmer (app/(km)) layouts.

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function siteMetadata(lang: Lang): Metadata {
  const t = translator(lang);
  const path = lang === "en" ? "/" : "/km";
  const title = `${profile.name} | ${t(profile.role)}`;
  const description =
    lang === "en"
      ? `Portfolio of ${profile.name}, ${profile.role} at ${profile.company} in Phnom Penh, Cambodia. Experience, skills, certifications and projects.`
      : `ផតហ្វូលីយ៉ូរបស់ ${profile.name} ${t(profile.role)}នៅ ${profile.company} រាជធានីភ្នំពេញ កម្ពុជា។ ${t("Experience, skills, certifications and projects.")}`;
  // Drawn by app/opengraph-image.tsx.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }];

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: siteUrl }],
    // Tells Google the two pages are the same content in different languages.
    alternates: { canonical: path, languages: { en: "/", km: "/km", "x-default": "/" } },
    // Proves site ownership to Google Search Console. Keep it, or verification is lost.
    verification: { google: "nAwb6SU7rCvXhyE4N_3-bn-BTGgeqwXlhZBArKuhRgc" },
    openGraph: {
      type: "profile",
      url: path,
      siteName: profile.name,
      locale: lang === "en" ? "en_US" : "km_KH",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export function SiteDocument({ lang, className = "", children }: { lang: Lang; className?: string; children: ReactNode }) {
  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} ${className} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
