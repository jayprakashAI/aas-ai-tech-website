import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Syne, JetBrains_Mono } from "next/font/google";
import { MotionEffects } from "@/components/MotionEffects";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-editorial",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Anagha Agile Systems | AAS-AI.tech — Intelligent Industrial Engineering",
  description:
    "Anagha Agile Systems (AAS-AI.tech) engineers integrated industrial AI, embedded hardware, IoT, edge intelligence, computer vision, and enterprise platforms for autonomous manufacturing.",
  openGraph: {
    title: "Anagha Agile Systems — Engineering the Autonomous Industrial Future",
    description:
      "Full-stack Intelligent Industrial Engineering — from physical assets to deterministic AI operations.",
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
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F4F7FC] text-[#071A35] antialiased font-sans selection:bg-[#38D9F5]/30 selection:text-[#071A35]">
        <MotionEffects />
        {children}
      </body>
    </html>
  );
}
