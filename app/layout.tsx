import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, Fira_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400","600","700","800"],
  display: "swap",
});
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});
const firaMono = Fira_Mono({
  subsets: ["latin"],
  variable: "--font-fira-mono",
  weight: ["400","500","700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajesh J — Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer with 4 years of experience building POS, web and desktop applications using React.js, Node.js, Electron.js, MySQL and SQLite.",
  keywords: [
    "Full Stack Developer","React.js","Node.js","Electron.js",
    "MySQL","SQLite","POS System","Software Engineer","Chennai",
  ],
  authors: [{ name: "Rajesh J" }],
  openGraph: {
    title: "Rajesh J — Full Stack Software Engineer",
    description: "Building reliable, offline-capable software — from salon POS to healthcare platforms.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${plusJakarta.variable} ${firaMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
