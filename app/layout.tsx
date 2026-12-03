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

const SITE_URL = "https://www.cfefoundation.com.ng";
const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: organizationInfo.seo.title,
  description: organizationInfo.seo.description,
  icons: {
    icon: [
      { url: "/images/brand/site-icon.webp", type: "image/webp" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/images/brand/site-icon.webp",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: organizationInfo.name,
    title: organizationInfo.name,
    description:
      "Every Elder Deserves Love, Care and Dignity. Join us in caring for our elders.",
    url: `${SITE_URL}/`,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Elders enjoying tea in a garden with a caregiver, Compassion for Elders Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: organizationInfo.name,
    description: "Every Elder Deserves Love, Care and Dignity.",
    images: [OG_IMAGE_URL],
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
