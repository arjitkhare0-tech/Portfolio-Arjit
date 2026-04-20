import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arjit Khare - Python & Full-Stack Developer",
  description: "Building AI-powered and scalable web solutions. B.Tech AI & Data Science student specializing in MERN stack and AI/ML technologies.",
  keywords: ["Python Developer", "Full-Stack Developer", "AI Engineer", "Data Science", "Next.js", "React", "Machine Learning"],
  authors: [{ name: "Arjit Khare" }],
  openGraph: {
    title: "Arjit Khare - Python & Full-Stack Developer",
    description: "Building AI-powered and scalable web solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          defaultTheme="system"
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
