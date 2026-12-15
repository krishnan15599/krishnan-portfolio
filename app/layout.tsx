import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krishnan K | Software Engineer — Angular, React, TypeScript, Node.js",
  description:
    "Software Engineer with 3+ years of experience building enterprise SaaS, CRM, and omnichannel communication platforms (WhatsApp, RCS, SMS, Email, Voice), multi-tenant Delivery CRM, and AI-powered SQL tools.",
  authors: [{ name: "Krishnan K" }],
  keywords: [
    "Krishnan K",
    "Software Engineer",
    "Angular 19",
    "React 19",
    "TypeScript",
    "Node.js",
    "Omnichannel CRM",
    "SaaS",
    "WebRTC",
    "Gemini API",
    "ElevenLabs",
    "Delivery CRM",
    "SQLScope",
  ],
};

export const viewport: Viewport = {
  themeColor: "#f6f5f1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${outfit.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="grain bg-paper font-sans text-ink antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
          >
            Skip to content
          </a>
          <Navbar />
          <div id="main">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
