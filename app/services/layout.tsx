import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive supply chain solutions: Precision Logistics, Heavy-Duty Transportation, Energy Haulage, Industrial Packaging. Tema, Ghana.",
  openGraph: {
    title: "Services | JANAF Unified Group",
    description:
      "Precision Logistics, Heavy-Duty Transportation, Energy Haulage, Industrial Packaging. Tema, Ghana.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
