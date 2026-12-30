import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nishita Pandey | AI/ML Engineer • Data Analyst • Full-Stack Developer",
  description:
    "Portfolio of Nishita Pandey — AI/ML engineer, data analyst and full-stack developer building intelligent, data-driven applications.",
  keywords: [
    "Nishita Pandey",
    "AI/ML Engineer",
    "Data Analyst",
    "Full-Stack Developer",
    "Machine Learning",
    "Deep Learning",
    "Spatio-Temporal ML",
    "Border Intrusion Detection",
    "HAL Internship",
    "AirGap System",
    "Portfolio",
    "Next.js",
  ],
  authors: [{ name: "Nishita Pandey" }],
  creator: "Nishita Pandey",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nishitapandey.dev",
    title: "Nishita Pandey | AI/ML Engineer • Data Analyst • Full-Stack Developer",
    description:
      "Building intelligent, data-driven products where AI meets thoughtful engineering.",
    siteName: "Nishita Pandey Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishita Pandey | AI/ML Engineer",
    description:
      "Building intelligent, data-driven products where AI meets thoughtful engineering.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
