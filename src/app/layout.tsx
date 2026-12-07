import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Patrick_Hand, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const uiSans = Plus_Jakarta_Sans({
  variable: "--font-ui-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const chalkHand = Patrick_Hand({
  variable: "--font-chalk-hand",
  subsets: ["latin"],
  weight: ["400"],
});

const uiMono = JetBrains_Mono({
  variable: "--font-ui-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Durgesh.OS",
  description: "Durgesh.OS — Playful classroom desktop operating system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${uiSans.variable} ${chalkHand.variable} ${uiMono.variable} h-full antialiased`}
    >
      <body className="h-full w-full overflow-hidden bg-[#1e3d32] text-slate-800 font-sans">
        {children}
      </body>
    </html>
  );
}
