import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/Layout";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.jandnexus.com";
const defaultTitle = "J&A Nexus Limited | Logistics, Transportation & Haulage";
const defaultDescription =
  "J&A Nexus Limited - Logistics, Transportation, Energy Products Haulage & Packaging. Tema Community 25, Golf Junction, Ghana.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | J&A Nexus Limited",
  },
  description: defaultDescription,
  keywords: [
    "J&A Nexus Limited",
    "logistics Ghana",
    "transportation Tema",
    "haulage",
    "energy products haulage",
    "industrial packaging",
    "customs clearance",
    "Tema port",
    "supply chain Ghana",
  ],
  authors: [{ name: "J&A Nexus Limited", url: siteUrl }],
  creator: "J&A Nexus Limited",
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: siteUrl,
    siteName: "J&A Nexus Limited",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/Nexus.png",
        width: 1200,
        height: 630,
        alt: "J&A Nexus Limited - Logistics, Transportation & Haulage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/Nexus.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    // Optional: add when you have them
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "J&A Nexus Limited",
  url: siteUrl,
  logo: `${siteUrl}/Nexus.png`,
  description: defaultDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tema Community 25",
    addressRegion: "Greater Accra",
    addressCountry: "GH",
  },
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "English",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
