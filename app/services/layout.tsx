import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive supply chain solutions: Precision Logistics, Heavy-Duty Transportation, Energy Haulage, Industrial Packaging. Tema, Ghana.",
  openGraph: {
    title: "Services | J&A Nexus Limited",
    description:
      "Precision Logistics, Heavy-Duty Transportation, Energy Haulage, Industrial Packaging. Tema, Ghana.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
