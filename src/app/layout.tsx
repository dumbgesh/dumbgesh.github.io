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
  title: {
    default: "Durgesh Pranendra Mishra — dumbgesh",
    template: "%s | Durgesh Pranendra Mishra",
  },
  description:
    "Personal website of Durgesh Pranendra Mishra (dumbgesh) — B.Sc. Data Science student at SDBI building across data science, machine learning, and AI engineering.",
  keywords: [
    "Durgesh Pranendra Mishra",
    "dumbgesh",
    "Data Science",
    "Machine Learning",
    "AI Engineering",
    "Kya-Ray",
    "Asthma Exacerbation Risk Prediction",
    "Portfolio",
  ],
  authors: [{ name: "Durgesh Pranendra Mishra", url: "https://github.com/dumbgesh" }],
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
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-foreground">
        {children}
      </body>
    </html>
  );
}
