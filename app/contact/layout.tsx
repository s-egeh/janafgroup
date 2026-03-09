import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Initiate dispatch. Direct lines to JANAF operational command. Tema Community 25, Golf Junction. Request fleet & freight operations or chat with dispatch via WhatsApp.",
  openGraph: {
    title: "Contact Us | JANAF Unified Group",
    description:
      "Contact JANAF—dispatch, fleet & freight. Tema Community 25, Golf Junction. WhatsApp & email.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
