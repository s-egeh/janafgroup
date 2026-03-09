import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/Layout";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.janafgroup.com";
const defaultTitle = "JANAF Unified Group | Logistics, Transportation & Haulage";
const defaultDescription =
  "JANAF Unified Group - Logistics, Transportation, Energy Products Haulage & Packaging. Tema Community 25, Golf Junction, Ghana.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | JANAF Unified Group",
  },
  description: defaultDescription,
  keywords: [
    "JANAF Unified Group",
    "logistics Ghana",
    "transportation Tema",
    "haulage",
    "energy products haulage",
    "industrial packaging",
    "customs clearance",
    "Tema port",
    "supply chain Ghana",
  ],
  authors: [{ name: "JANAF Unified Group", url: siteUrl }],
  creator: "JANAF Unified Group",
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: siteUrl,
    siteName: "JANAF Unified Group",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/Janaf.png",
        width: 1200,
        height: 630,
        alt: "JANAF Unified Group - Logistics, Transportation & Haulage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/Janaf.png"],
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
  name: "JANAF Unified Group",
  url: siteUrl,
  logo: `${siteUrl}/Janaf.png`,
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
