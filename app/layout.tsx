import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fira_Code, Nunito_Sans, Instrument_Serif} from "next/font/google";
import { personalLinks, site } from "@/data/data";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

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

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Camryn Pearson",
  jobTitle: "Designer & Developer",
  url: "https://www.camrynpearson.com/",
  sameAs: [personalLinks.github, personalLinks.linkedin],
};

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  metadataBase: new URL("https://www.camrynpearson.com/"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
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
        className={`${nunitoSans.variable} ${firaCode.variable} ${instrumentSerif.variable} antialiased`}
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
