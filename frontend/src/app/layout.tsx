import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const PAGE_TITLE = "Goat Solutions — Modern Software & Digital Engineering";
const PAGE_DESCRIPTION =
  "Goat Solutions builds reliable web platforms, FastAPI backends, and scalable digital systems tailored for modern businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Goat Solutions",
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
      <body className="min-h-screen bg-[#fafafa] font-sans text-[#101820] antialiased">
        {children}
      </body>
    </html>
  );
}
