import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import { organizationInfo } from "@/data/organization";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HashScrollHandler } from "@/components/HashScrollHandler";

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: organizationInfo.seo.title,
  description: organizationInfo.seo.description,
  icons: {
    icon: [{ url: "/images/brand/site-icon.webp", type: "image/webp" }],
    shortcut: "/images/brand/site-icon.webp",
    apple: "/images/brand/site-icon.webp",
  },
  openGraph: {
    title: organizationInfo.seo.title,
    description: organizationInfo.seo.description,
    type: "website",
    locale: "en_NG",
    siteName: organizationInfo.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh flex flex-col bg-cream-50 text-charcoal-900">
        <HashScrollHandler />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
