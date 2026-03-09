import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Rooted in Tema, built for the continent. JANAF Unified Group—architects of the West African supply chain. Leadership, timeline, safety commitment, and strategic hub at Community 25.",
  openGraph: {
    title: "About Us | JANAF Unified Group",
    description:
      "Rooted in Tema, built for the continent. Leadership, timeline, safety & strategic hub at Golf Junction, Tema Community 25.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
