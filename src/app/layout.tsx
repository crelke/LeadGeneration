import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/content/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${siteConfig.siteName}`,
    default: `${siteConfig.siteName} | ${siteConfig.tagline}`,
  },
  description:
    "Specialized mortgage solutions for Canadian physicians and medical professionals. Expert guidance for medical residents, new-to-practice doctors, and established physicians across all Canadian provinces.",
  openGraph: {
    title: `${siteConfig.siteName} | ${siteConfig.tagline}`,
    description:
      "Specialized mortgage solutions for Canadian physicians and medical professionals. Expert guidance for medical residents, new-to-practice doctors, and established physicians.",
    siteName: siteConfig.siteName,
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
