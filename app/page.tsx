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
    "JANAF Unified Group—logistics, heavy-duty transportation, energy haulage & industrial packaging. Rooted in Tema Community 25, Golf Junction, Ghana. Get a quote.",
  openGraph: {
    title: "JANAF Unified Group | Logistics, Transportation & Haulage",
    description:
      "JANAF Unified Group—logistics, heavy-duty transportation, energy haulage & industrial packaging. Tema Community 25, Ghana.",
    images: ["/Janaf.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Janaf.png"],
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
