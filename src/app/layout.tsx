import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import ContentSensor from "@/components/ContentSensor";
import CookieConsent from "@/components/CookieConsent";
import SessionCounter from "@/components/SessionCounter";
import { SITE_URL, buildOrganizationAndWebsiteSchema } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "weeds.dk — Dansk shop og vidensplatform for EU-lovlige hampeprodukter",
    template: "%s",
  },
  description:
    "Dansk shop med laboratorietestede, EU-lovlige hampeprodukter samt uafhængige nyheder, forskningsanalyser og praktiske guides om cannabinoider og regulering.",
  openGraph: {
    siteName: "weeds.dk",
    locale: "da_DK",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=bud2026static", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png?v=bud2026static", sizes: "128x128", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png?v=bud2026static",
    apple: "/favicon.png?v=bud2026static",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgAndSiteSchema = buildOrganizationAndWebsiteSchema();

  return (
    <html
      lang="da"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgAndSiteSchema) }}
        />
        <Suspense fallback={null}>
          <ContentSensor />
        </Suspense>
        {children}
        <CookieConsent />
        <SessionCounter />
      </body>
    </html>
  );
}
