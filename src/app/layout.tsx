import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Alfredo Ferrer | Tech-Driven CPA, Attorney & Finance Specialist",
  description:
    "Bilingual Certified Public Accountant (CPA) & Legal Professional specializing in automated financial operations, QuickBooks Online, and multi-entity accounting for US and global businesses.",
  keywords: [
    "Alfredo Ferrer",
    "CPA",
    "Attorney",
    "Bookkeeper",
    "QuickBooks Online",
    "Financial Operations",
    "Remote Finance Specialist",
    "US GAAP",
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
      className={`${sans.variable} ${serif.variable} ${mono.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full bg-[#000000] text-[#C9DBE9] font-sans selection:bg-[#1F3952] selection:text-[#C9DBE9] flex flex-col bg-tech-grid">
        {children}
      </body>
    </html>
  );
}
