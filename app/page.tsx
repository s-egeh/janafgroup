import type { Metadata } from "next";
import { HeroSlider } from "@/components/HeroSlider";
import { AboutSection } from "@/components/AboutSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { WhyJANAFSection } from "@/components/WhyJANAFSection";
import { FleetShowcase } from "@/components/FleetShowcase";
import { ContactQuoteSection } from "@/components/ContactQuoteSection";

export const metadata: Metadata = {
  title: "Home",
  description:
    "J&A Nexus Limited—logistics, heavy-duty transportation, energy haulage & industrial packaging. Rooted in Tema Community 25, Golf Junction, Ghana. Get a quote.",
  openGraph: {
    title: "J&A Nexus Limited | Logistics, Transportation & Haulage",
    description:
      "J&A Nexus Limited—logistics, heavy-duty transportation, energy haulage & industrial packaging. Tema Community 25, Ghana.",
    images: ["/Nexus.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Nexus.png"],
  },
};

export default function Home() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <CapabilitiesSection />
      <WhyJANAFSection />
      <FleetShowcase />
      <ContactQuoteSection />
    </>
  );
}
