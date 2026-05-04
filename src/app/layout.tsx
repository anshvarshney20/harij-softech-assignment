import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ConsultOpen — Learning workspace",
  description: "Dashboard, career roadmap sessions, and ConsultOpen AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body
        className="min-h-full bg-[var(--bg-page)] text-[var(--text)]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
