"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Fuel, Container, Package } from "lucide-react";

const fleetItems = [
  {
    id: "tankers",
    title: "High-Capacity Tankers",
    description:
      "Engineered for safe, compliant energy and chemical transport.",
    spec: "Certified for volatile and sensitive cargo. Continuous monitoring, ADR-compliant where applicable.",
    icon: Fuel,
  },
  {
    id: "flatbeds",
    title: "Heavy-Duty Flatbeds",
    description:
      "For containerized cargo, construction materials, and oversized machinery.",
    spec: "Multiple axle configurations. Heavy-duty tie-downs and securing equipment for all load types.",
    icon: Container,
  },
  {
    id: "box",
    title: "Secure Box Trucks",
    description:
      "Weather-proof transit for packaged goods and sensitive logistics.",
    spec: "Enclosed cargo space. Ideal for electronics, retail, and time-sensitive deliveries.",
    icon: Package,
  },
];

export function FleetShowcase() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="fleet" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-navy text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          Our Arsenal on Wheels.
        </motion.h2>

        {/* Horizontal scrollable carousel */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth md:overflow-x-visible md:flex-wrap md:justify-center md:gap-8">
          {fleetItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                layout
                layoutId={item.id}
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="flex-shrink-0 w-[280px] sm:w-[320px] snap-center cursor-pointer rounded-xl border-2 border-gray-100 overflow-hidden bg-gray-50 hover:border-cyan/40 transition-colors"
                style={{
                  boxShadow: isExpanded
                    ? "0 20px 40px -12px rgba(0,0,0,0.15), 0 0 0 2px rgba(0, 160, 227, 0.4)"
                    : undefined,
                }}
              >
                <motion.div
                  layout
                  className="p-6 md:p-8"
                  initial={false}
                >
                  <div className="w-14 h-14 rounded-xl bg-cyan/10 flex items-center justify-center text-cyan mb-4">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <p className="text-sm font-medium text-navy mb-1">
                          Specs & use
                        </p>
                        <p className="text-gray-600 text-sm">{item.spec}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <p className="mt-3 text-cyan text-sm font-medium">
                    {isExpanded ? "Click to collapse" : "Click for specs"}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
