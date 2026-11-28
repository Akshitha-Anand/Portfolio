import type { Metadata } from "next";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Akshitha Anand — Software Development Engineer | Full-Stack & AI/ML",
  description:
    "Portfolio of Akshitha Anand, Software Development Engineer specializing in React, TypeScript, Node.js, MongoDB, and AI/ML integration.",
  keywords: [
    "Akshitha Anand",
    "Software Development Engineer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "AI/ML",
    "TypeScript",
    "MongoDB",
  ],
  authors: [{ name: PORTFOLIO_PROFILE.name }],
  openGraph: {
    title: "Akshitha Anand — Software Development Engineer | Full-Stack & AI/ML",
    description: PORTFOLIO_PROFILE.bio,
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/images/portrait.jpg",
        width: 900,
        height: 1200,
        alt: PORTFOLIO_PROFILE.portrait.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshitha Anand — Software Development Engineer",
    description: PORTFOLIO_PROFILE.bio,
    images: ["/images/portrait.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_PROFILE.name,
    jobTitle: PORTFOLIO_PROFILE.title,
    email: PORTFOLIO_PROFILE.contact.email,
    url: siteUrl,
    sameAs: [
      PORTFOLIO_PROFILE.contact.linkedin,
      PORTFOLIO_PROFILE.contact.github,
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en">
      <body className="bg-obsidian-grid font-sans text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
