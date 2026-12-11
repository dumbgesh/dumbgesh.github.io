import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Durgesh.OS",
  description: "Durgesh.OS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full w-full bg-[#F5F4EF]">{children}</body>
    </html>
  );
}
