import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Initiate dispatch. Direct lines to J&A Nexus operational command. Tema Community 25, Golf Junction. Request fleet & freight operations or chat with dispatch via WhatsApp.",
  openGraph: {
    title: "Contact Us | J&A Nexus Unified Group",
    description:
      "Contact J&A Nexus—dispatch, fleet & freight. Tema Community 25, Golf Junction. WhatsApp & email.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
