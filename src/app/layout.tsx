import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Muhammad Mohsin | Full-Stack Engineer",
  description:
    "Full-Stack Engineer with 3+ years of experience building scalable web applications with React, Next.js, Node.js, TypeScript, AWS, and AI workflow optimization.",
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "Muhammad Mohsin",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Mohsin" }],
  openGraph: {
    title: "Muhammad Mohsin | Full-Stack Engineer",
    description:
      "Building scalable web applications with modern stacks & AI-driven workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
