import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Manokrajin — Mahran Radifan Zhafir | Playable Bikini Bottom Portfolio",
  description:
    "Interactive Bikini Bottom portfolio of Mahran Radifan Zhafir (Manokrajin) — Sales & Marketing at Perum Bulog and Flutter Developer behind myRPK, POS myRPK, Banpang Mobile, and Klik SPHP.",
  openGraph: {
    title: "Manokrajin — Mahran Radifan Zhafir | Portfolio",
    description:
      "Sales & Marketing | Flutter Developer. Explore live Perum Bulog apps, playable Krusty Krab delivery previews, and Bikini Bottom mini-games.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${bricolage.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased selection:bg-reef-yellow/60 selection:text-reef-ink`}
      >
        {children}
      </body>
    </html>
  );
}
