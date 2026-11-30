import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import ContentSensor from "@/components/ContentSensor";
import CookieConsent from "@/components/CookieConsent";
import SessionCounter from "@/components/SessionCounter";
import RotatingFavicon from "@/components/layout/RotatingFavicon";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Digital Cooperative Protocol",
  description: "Cooperative ledger, compliance engine, and democratic supplier network.",
  icons: {
    icon: [
      { url: "/favicon.gif", type: "image/gif" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "128x128", type: "image/png" },
    ],
    shortcut: "/favicon.gif",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RotatingFavicon />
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
