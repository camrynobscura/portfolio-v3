import type { Metadata } from "next";
import { Fira_Code, Nunito_Sans } from "next/font/google";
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
        {children}
      </body>
    </html>
  );
}
