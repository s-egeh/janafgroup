import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Precision Logistics",
  description:
    "Customs clearance, warehousing & distribution from Tema Port. JANAF Unified Group—precision logistics and supply chain solutions. Golf Junction, Tema Community 25, Ghana.",
  openGraph: {
    title: "Precision Logistics | JANAF Unified Group",
    description:
      "Customs clearance, warehousing & distribution from Tema Port. Precision logistics, Tema Community 25, Ghana.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function LogisticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
