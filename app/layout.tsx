import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Krishnan K | Software Engineer — Angular, React, TypeScript, Node.js",
  description:
    "Software Engineer with 3+ years of experience building enterprise SaaS, omnichannel CRM platforms (WhatsApp, RCS, Voice, Collections), and full-stack logistics systems.",
  authors: [{ name: "Krishnan K" }],
  keywords: [
    "Krishnan K",
    "Software Engineer",
    "Angular 19",
    "React",
    "TypeScript",
    "Node.js",
    "Omnichannel CRM",
    "SaaS",
    "WebRTC",
    "Delivery CRM",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#050811] text-slate-100 antialiased font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
