import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Energy Products Haulage",
  description:
    "NPA-certified tanker haulage for fuels & chemicals. J&A Nexus Limited—24/7 command center, telematics, safe energy transport. Tema, Ghana.",
  openGraph: {
    title: "Energy Products Haulage | J&A Nexus Limited",
    description:
      "NPA-certified tanker haulage, 24/7 command center & telematics. Tema, Ghana.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function EnergyHaulageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
