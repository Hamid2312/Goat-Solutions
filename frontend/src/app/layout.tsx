import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const PAGE_TITLE = "Goat Solutions | Software, AI, design and digital marketing";
const PAGE_DESCRIPTION =
  "Goat Solutions builds websites, software and AI, and handles design and digital marketing. One team to help your business become the greatest of all time.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="min-h-screen bg-white font-sans text-[#101820] antialiased">
        {children}
      </body>
    </html>
  );
}
