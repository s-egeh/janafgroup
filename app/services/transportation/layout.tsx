import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Heavy-Duty Transportation",
  description:
    "Heavy-duty flatbeds, container transit & project cargo. J&A Nexus Limited—reliable haulage from Tema. Fleet maintenance, telematics, Golf Junction, Ghana.",
  openGraph: {
    title: "Heavy-Duty Transportation | J&A Nexus Limited",
    description:
      "Heavy-duty flatbeds, container transit & project cargo. Fleet maintenance & telematics. Tema, Ghana.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function TransportationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
