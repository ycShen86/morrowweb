import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "Morrow - Beyond Dreams",
  description: "AI-enabled pillows that record dreams and generate psychoanalytic identity reports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.variable} antialiased min-h-screen bg-background text-foreground`}>
        <div className="grain-overlay"></div>
        {children}
      </body>
    </html>
  );
}
