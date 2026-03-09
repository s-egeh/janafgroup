"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Truck, Package, Fuel, Box } from "lucide-react";

const capabilities = [
  {
    title: "Precision Logistics",
    description:
      "From customs clearance coordination at Tema Port to complex supply chain routing, we manage the chaos so you don't have to.",
    icon: Truck,
  },
  {
    title: "Heavy-Duty Transportation",
    description:
      "Whether it's raw materials or finished goods, our rigs and flatbeds are maintained to handle the region's toughest terrains.",
    icon: Package,
  },
  {
    title: "Energy Products Haulage",
    description:
      "When it comes to volatile cargo, we leave zero room for error. Strict compliance, continuous monitoring, and highly trained operators.",
    icon: Fuel,
  },
  {
    title: "Industrial Packaging",
    description:
      "Custom crating, palletizing, and shrink-wrapping. Because what happens on the road shouldn't show on your freight.",
    icon: Box,
  },
];

function TiltCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 300, damping: 25 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), spring);
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const relX = (e.clientX - centerX) / rect.width;
    const relY = (e.clientY - centerY) / rect.height;
    x.set(relX);
    y.set(relY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-full flex flex-col transition-shadow duration-300"
    >
      <div
        className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
        style={{
          boxShadow: hovered
            ? "0 0 0 2px rgba(0, 160, 227, 0.6), 0 0 24px rgba(0, 160, 227, 0.25)"
            : "none",
        }}
      />
      <motion.div
        className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan mb-4"
        style={{ transform: "translateZ(20px)" }}
        animate={hovered ? { scale: [1, 1.15, 1] } : {}}
        transition={{ duration: 0.4 }}
      >
        <Icon className="w-6 h-6" />
      </motion.div>
      <h3
        className="text-lg font-semibold text-navy mb-2"
        style={{ transform: "translateZ(12px)" }}
      >
        {title}
      </h3>
      <p
        className="text-gray-600 text-sm leading-relaxed flex-1"
        style={{ transform: "translateZ(8px)" }}
      >
        {description}
      </p>
    </motion.div>
  );
}

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Capabilities
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            From port to final destination—logistics, haulage, and packaging that
            delivers.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {capabilities.map((cap) => (
            <TiltCard
              key={cap.title}
              title={cap.title}
              description={cap.description}
              icon={cap.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
