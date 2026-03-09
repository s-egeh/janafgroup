import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Packaging",
  description:
    "Custom crating, palletizing, shrink wrap & on-site packaging. JANAF Unified Group—ISPM 15 compliant, industrial packaging for machinery & export. Tema, Ghana.",
  openGraph: {
    title: "Industrial Packaging | JANAF Unified Group",
    description:
      "Custom crating, palletizing, shrink wrap. ISPM 15 compliant. Tema, Ghana.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
  },
};

export default function PackagingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
