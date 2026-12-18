import type { Metadata } from "next";
import localFont from "next/font/local";
import { Athiti, Bakbak_One } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import "./globals.css";

const yatraOne = localFont({
  src: "../assets/hero/YatraOne-Regular.ttf",
  variable: "--font-yatra-one",
  display: "swap",
});

const breeSerif = localFont({
  src: "../assets/fonts/BreeSerif-Regular.ttf",
  variable: "--font-bree-serif",
  display: "swap",
});

const inter = localFont({
  src: "../assets/fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  display: "swap",
});

const athiti = Athiti({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-athiti",
  display: "swap",
});

const bakbakOne = Bakbak_One({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-bakbak-one",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project-Armin | Web",
  description: "Main web application for Project-Armin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${yatraOne.variable} ${breeSerif.variable} ${inter.variable} ${athiti.variable} ${bakbakOne.variable}`}
    >
      <body className="min-h-screen bg-[var(--paper)] text-[var(--ink-soft)] antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
