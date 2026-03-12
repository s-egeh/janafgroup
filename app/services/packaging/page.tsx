"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ServiceFAQAccordion, type FAQItem } from "@/components/ServiceFAQAccordion";
import { CustomCratingForm } from "@/components/ServiceForms";

const packagingFAQs: FAQItem[] = [
  {
    question: "Do you provide on-site packaging at our facility?",
    answer:
      "Yes. Depending on the scale of the machinery or cargo, our packaging strike-team can deploy to your location to custom-crate and secure your assets before they even move.",
  },
  {
    question: "Are your wooden crates compliant for international export?",
    answer:
      "All our timber packaging meets ISPM 15 standards (heat-treated and fumigated), ensuring your cargo won't be rejected by international customs.",
  },
];

const solutions = [
  {
    title: "Custom Wooden Crating",
    copy: "Heavy-duty, ISPM 15-compliant timber enclosures built to the exact specifications of your machinery, ensuring safe international export.",
    image: "https://images.unsplash.com/photo-1590497008432-598f04441de8?q=80&w=1391&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Palletizing & Securing",
    copy: "Precision load balancing. We utilize industrial-grade strapping, blocking, and bracing to maximize container space and ensure zero movement.",
    image: "https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Weather-Proofing & Shrink Wrapping",
    copy: "Creating an impenetrable barrier against the elements. We use specialized moisture-barrier bags, desiccants, and heavy-duty shrink wrap to prevent rust and water damage.",
    image: "https://images.unsplash.com/photo-1656988826404-bbb5ccb779bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "On-Site Packaging Strike Teams",
    copy: "Can't move the equipment unboxed? Our mobile packaging unit deploys directly to your facility with all materials to secure your assets on-site.",
    image: "https://images.unsplash.com/photo-1590497008432-598f04441de8?q=80&w=1391&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const materials = [
  { name: "Treated Timber", tagline: "ISPM 15 compliant, structural grade" },
  { name: "Steel Strapping", tagline: "High tensile, load-secure" },
  { name: "VCI Plastics", tagline: "Vapor corrosion inhibitor protection" },
];

export default function PackagingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero: Fortified for the Journey */}
      <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-navy"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1590497008432-598f04441de8?q=80&w=1391&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        />
        <div className="absolute inset-0 bg-navy/70 bg-gradient-to-t from-navy/95 via-transparent to-navy/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Fortified for the Journey.
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Industrial-grade packaging engineered to protect your most valuable assets from impact, weather, and the harshest transit conditions.
          </motion.p>
        </div>
      </section>

      {/* Section 1: The Protection Philosophy — image LEFT, text RIGHT */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-cyan/20 shadow-xl order-2 md:order-1"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-navy"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1590497008432-598f04441de8?q=80&w=1391&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
              <div className="absolute inset-0 bg-navy/30" />
            </motion.div>
            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy">
                The Protection Philosophy
              </h2>
              <p className="mt-6 text-gray-600 leading-relaxed text-lg">
                The road is unforgiving, but your cargo shouldn&apos;t feel it. Standard boxes don&apos;t protect multi-million cedi machinery. We design, engineer, and construct bespoke industrial packaging solutions that absorb shock, block moisture, and prevent load shifts during transit.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Packaging Solutions Grid — 4 cards with hover zoom */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-navy text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Packaging Solutions
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {solutions.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-gray-200 shadow-sm hover:border-cyan/40 hover:shadow-lg transition-all duration-300"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${item.image}')`,
                  }}
                />
                <div className="absolute inset-0 bg-navy/75 group-hover:bg-navy/55 transition-colors duration-300" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <h3 className="text-lg font-semibold text-white group-hover:text-cyan transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/90 leading-relaxed">{item.copy}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Materials Showcase — interactive slider */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            className="text-lg md:text-xl text-white/90 text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            We don&apos;t cut corners on materials. Every nail, strap, and plank is selected for maximum tensile strength and durability, guaranteeing that what goes into the crate comes out in pristine condition.
          </motion.p>
          <MaterialsCarousel />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-navy mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <ServiceFAQAccordion items={packagingFAQs} />
        </div>
      </section>

      {/* Section 4: Custom Packaging Inquiry */}
      <section className="py-20 md:py-28 bg-gray-50 border-t border-gray-200">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-navy text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Custom Packaging Inquiry
          </motion.h2>
          <p className="text-gray-600 text-center mb-8">
            Provide dimensions and specs. We&apos;ll quote your custom crating solution.
          </p>
          <div className="bg-navy rounded-2xl p-6 md:p-8 border-2 border-cyan/20">
            <CustomCratingForm />
          </div>
        </div>
      </section>
    </div>
  );
}

function MaterialsCarousel() {
  const [index, setIndex] = useState(0);

  return (
    <motion.div
      className="relative rounded-2xl border-2 border-cyan/30 bg-[#0a1628]/80 overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="overflow-hidden">
        <motion.div
          className="flex"
          style={{ width: `${materials.length * 100}%` }}
          animate={{ x: `-${index * (100 / materials.length)}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {materials.map((item) => (
            <div
              key={item.name}
              className="flex flex-col md:flex-row items-center justify-center gap-8 p-8 md:p-12 flex-shrink-0"
              style={{ width: `${100 / materials.length}%` }}
            >
              <div className="w-32 h-32 rounded-xl bg-cyan/20 border-2 border-cyan/40 flex items-center justify-center text-cyan/90 font-bold text-center text-sm md:text-base px-4">
                {item.name}
              </div>
              <p className="text-white/90 text-lg md:text-xl text-center md:text-left max-w-md">
                {item.tagline}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex justify-center gap-2 py-4 border-t border-cyan/20">
        {materials.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-cyan" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`View ${materials[i].name}`}
          />
        ))}
      </div>
    </motion.div>
  );
}
