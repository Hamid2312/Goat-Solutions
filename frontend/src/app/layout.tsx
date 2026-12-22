import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Goat Solutions — Modern Software & Digital Engineering",
  description:
    "Goat Solutions builds reliable web platforms, FastAPI backends, and scalable digital systems tailored for modern businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#fafafa] font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
