import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TwoBoysHustler | Code. Build. Deliver.",
  description:
    "We are TwoBoysHustler — two passionate developers building cutting-edge web applications, AI-powered platforms, cybersecurity tools, and enterprise solutions.",
  keywords: [
    "web development",
    "AI solutions",
    "cybersecurity",
    "full-stack",
    "enterprise software",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
