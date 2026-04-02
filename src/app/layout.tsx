import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BrasUX | Soluções Digitais",
  description: "Landing Pages de alta performance com identidade brasileira.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-950">
        {/* Navbar fixa para todo o ecossistema BrasUX */}
        <Navbar />
        
        {/* O padding-top (pt-16) compensa a altura da Navbar fixa */}
        <div className="flex-1 pt-16">
          {children}
        </div>
      </body>
    </html>
  );
}