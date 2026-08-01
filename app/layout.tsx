import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fira_Code, Nunito_Sans } from "next/font/google";
import { personalLinks } from "@/data/data";
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: "variable",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: "variable",
});

const siteName = "Camryn Pearson";
const title = "Camryn Pearson — Designer & Developer";
const description =
  "Brooklyn-based designer and developer building beautiful and accessible websites and apps with React, Next.js, Javascript, CSS/SCSS, and PostgreSQL.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Camryn Pearson",
  jobTitle: "Designer & Developer",
  url: "https://www.camrynpearson.com/",
  sameAs: [personalLinks.github, personalLinks.linkedin],
};

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://www.camrynpearson.com/"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#12161f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunitoSans.variable} ${firaCode.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "108f2e6aec2947c0ab85ca81b005c96a"}'
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
