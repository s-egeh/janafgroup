import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Packaging",
  description:
    "Custom crating, palletizing, shrink wrap & on-site packaging. J&A Nexus Limited—ISPM 15 compliant, industrial packaging for machinery & export. Tema, Ghana.",
  openGraph: {
    title: "Industrial Packaging | J&A Nexus Limited",
    description:
      "Custom crating, palletizing, shrink wrap. ISPM 15 compliant. Tema, Ghana.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function PackagingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
