import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Energy Products Haulage",
  description:
    "NPA-certified tanker haulage for fuels & chemicals. JANAF Unified Group—24/7 command center, telematics, safe energy transport. Tema, Ghana.",
  openGraph: {
    title: "Energy Products Haulage | JANAF Unified Group",
    description:
      "NPA-certified tanker haulage, 24/7 command center & telematics. Tema, Ghana.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function EnergyHaulageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
