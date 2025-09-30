import type { Metadata } from "next";
import {
  Inter,
  Fira_Code,
  Nunito_Sans
} from "next/font/google";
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

export const metadata: Metadata = {
  title: "Camryn Pearson",
  description: "Personal portfolio website of Camryn Pearson, software engineer and designer with experience in Javascript, React, Redux, Express, and Node.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunitoSans.variable} ${firaCode.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
