"use client";

import { Truck, Fuel, Package, Ship } from "lucide-react";

const services = [
  {
    title: "Logistics & General Transportation",
    description:
      "End-to-end logistics solutions, freight forwarding, and reliable transportation across Ghana and the West African corridor.",
    icon: Truck,
  },
  {
    title: "Energy Products Haulage",
    description:
      "Safe, compliant haulage of fuel, gas, and petroleum products with dedicated fleet and trained personnel.",
    icon: Fuel,
  },
  {
    title: "Professional Packaging",
    description:
      "Secure packaging, crating, and handling services to protect your cargo throughout the supply chain.",
    icon: Package,
  },
  {
    title: "Port & Multimodal Support",
    description:
      "Leveraging proximity to Tema Port for sea, road, and air coordination and customs support.",
    icon: Ship,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Our Services
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive logistics, transportation, and packaging solutions
            tailored to your business needs.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-cyan/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
