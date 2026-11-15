import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Tax Helper",
  title: {
    default: "Tax Helper - Understand Indian Income Tax",
    template: "%s | Tax Helper",
  },
  description:
    "A free, source-backed guide to Indian income tax. Work out your tax situation, compare regimes, collect the right documents, and file with confidence.",
  keywords: [
    "Indian income tax",
    "income tax India",
    "old regime vs new regime",
    "income tax slabs",
    "Section 80C",
    "Form 16",
    "AIS",
    "ITR filing",
    "tax deductions",
  ],
  category: "education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Tax Helper",
    locale: "en_IN",
    url: "/",
    title: "Tax Helper - Understand Indian Income Tax",
    description:
      "A free, source-backed guide to Indian income tax. Compare regimes, collect the right documents, and file with confidence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tax Helper - Understand Indian Income Tax",
    description:
      "A free, source-backed guide to Indian income tax. Compare regimes, collect the right documents, and file with confidence.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <div className="flex w-full flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
