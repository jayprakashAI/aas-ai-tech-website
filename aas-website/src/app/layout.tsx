import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://aas-ai.tech"),
  title: {
    default: "Anagha Agile Systems (AAS-AI.tech) | Full-Stack Industrial Intelligence",
    template: "%s | Anagha Agile Systems",
  },
  description:
    "Anagha Agile Systems Private Limited engineers embedded hardware, industrial IoT, edge intelligence, computer vision, and deterministic AI platforms for connected manufacturing.",
  keywords: [
    "Anagha Agile Systems",
    "AAS-AI.tech",
    "Industrial AI",
    "Edge Intelligence",
    "Industrial IoT",
    "Deterministic AI",
    "Smart Analytics Strategic Insights Suite",
    "Manufacturing Analytics Bengaluru",
  ],
  alternates: {
    canonical: "https://aas-ai.tech",
  },
  openGraph: {
    type: "website",
    url: "https://aas-ai.tech",
    siteName: "Anagha Agile Systems (AAS-AI.tech)",
    title: "Anagha Agile Systems | Full-Stack Industrial Intelligence",
    description:
      "Connecting shop-floor equipment, edge AI, computer vision, and enterprise decision platforms with deterministic governance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anagha Agile Systems (AAS-AI.tech)",
    description:
      "Full-stack industrial intelligence — embedded hardware, edge AI, computer vision, and enterprise platforms.",
  },
};

import { MotionEffects } from "@/components/MotionEffects";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk, Syne } from "next/font/google";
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
