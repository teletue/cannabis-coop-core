import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "../globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "weeds.dk — Uafhængige nyheder, analyser og guides",
  description:
    "Evidensbaseret viden, regulatoriske analyser og praktiske guides om hamp, cannabinoider og det endocannabinoide system i Danmark og EU.",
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

export default function MediaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${lora.variable} min-h-screen flex flex-col font-serif`}>
      <Navigation />
      <main className="flex-1 bg-[#FAF9F6]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
