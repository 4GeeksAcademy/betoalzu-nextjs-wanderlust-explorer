import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderlust Explorer",
  description: "Explora y guarda experiencias unicas alrededor del mundo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppProviders>
          <div className="app-bg" />
          <Navbar />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
