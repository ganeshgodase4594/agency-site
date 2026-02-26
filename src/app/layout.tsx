import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "8Core Labs – Freelance Engineering Agency",
  description:
    "We build scalable mobile apps, web apps, IoT solutions, and cloud-native backends for startups and modern businesses using React, Next.js, Flutter, Node.js, Python, Spring Boot, and AWS.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "8Core Labs – Building Scalable Digital Products",
    description:
      "Freelance agency of 8 experienced engineers delivering mobile apps, web apps, IoT, APIs, and cloud infrastructure for startups and SaaS founders.",
    url: "https://your-domain.com",
    siteName: "8Core Labs",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground scroll-smooth`}
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ScrollProgress />
          <Navbar />
          <main className="pt-20">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}

