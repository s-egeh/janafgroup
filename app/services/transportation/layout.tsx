import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Heavy-Duty Transportation",
  description:
    "Heavy-duty flatbeds, container transit & project cargo. JANAF Unified Group—reliable haulage from Tema. Fleet maintenance, telematics, Golf Junction, Ghana.",
  openGraph: {
    title: "Heavy-Duty Transportation | JANAF Unified Group",
    description:
      "Heavy-duty flatbeds, container transit & project cargo. Fleet maintenance & telematics. Tema, Ghana.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function TransportationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
