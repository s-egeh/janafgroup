import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Precision Logistics",
  description:
    "Customs clearance, warehousing & distribution from Tema Port. J&A Nexus Limited—precision logistics and supply chain solutions. Golf Junction, Tema Community 25, Ghana.",
  openGraph: {
    title: "Precision Logistics | J&A Nexus Limited",
    description:
      "Customs clearance, warehousing & distribution from Tema Port. Precision logistics, Tema Community 25, Ghana.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function LogisticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
