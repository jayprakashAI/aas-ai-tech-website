import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const ibmPlex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "AAS-AI.tech | Industrial AI, IoT, Embedded & Intelligent Engineering",
  description:
    "AAS engineers integrated industrial AI, embedded hardware, IoT, edge intelligence, computer vision and enterprise software solutions for smarter manufacturing and industrial operations.",
  openGraph: {
    title: "Engineering the Intelligence Behind the Autonomous Industrial Future.",
    description:
      "Full-stack Intelligent Industrial Engineering — from physical assets to intelligent operations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlex.variable}`}>
      <body className="bg-midnight text-ice antialiased font-sans">{children}</body>
    </html>
  );
}
