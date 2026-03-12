"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Container, Mountain, Globe, Box } from "lucide-react";
import { ServiceFAQAccordion, type FAQItem } from "@/components/ServiceFAQAccordion";
import { DeployRigForm } from "@/components/ServiceForms";

const transportationFAQs: FAQItem[] = [
  {
    question: "What is the maximum payload your flatbeds can handle?",
    answer:
      "Our fleet is equipped to handle standard 20ft and 40ft containers, as well as oversized project cargo. For extreme tonnage, please contact dispatch for specialized rig availability.",
  },
  {
    question: "Is my cargo insured while in transit?",
    answer:
      "Absolutely. We carry comprehensive Goods-in-Transit (GIT) insurance. We treat your assets with the highest level of financial and physical security.",
  },
];

const haulageCapabilities = [
  {
    title: "Container Transit",
    copy: "Seamless movement of 20ft and 40ft containers directly from Tema Port to your facility, fully secured and tracked.",
    icon: Container,
  },
  {
    title: "Oversized & Project Cargo",
    copy: "For infrastructure and mining projects, we provide specialized flatbed configurations to handle abnormal loads that standard trucks can't touch.",
    icon: Mountain,
  },
  {
    title: "Cross-Border Haulage",
    copy: "Expanding your reach. We navigate the customs, borders, and complex routes of neighboring West African nations to deliver your goods regionally.",
    icon: Globe,
  },
  {
    title: "Raw Material Transport",
    copy: "Rugged transport for agricultural yields, construction materials, and heavy industrial supplies.",
    icon: Box,
  },
];

export default function TransportationPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen">
      {/* Hero: parallax truck imagery */}
      <section
        ref={heroRef}
        className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            y: heroY,
            backgroundImage: "url('https://images.unsplash.com/photo-1734903251828-b8d4c0423e56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        />
        <div className="absolute inset-0 bg-navy/60 bg-gradient-to-t from-navy/95 via-transparent to-navy/50" />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          style={{ opacity: heroOpacity }}
        >
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Built for the Heavy Lift.
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Brute force meets precision routing. Versatile, meticulously maintained fleets ready for West Africa&apos;s toughest terrains.
          </motion.p>
        </motion.div>
      </section>

      {/* Section 1: The Fleet Philosophy — video left, text right */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              className="relative aspect-video rounded-2xl overflow-hidden bg-navy/90 border-2 border-cyan/20"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              >
                <source src="/truck-tire-roll.mp4" type="video/mp4" />
              </video>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1734903251828-b8d4c0423e56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-navy">
                The Fleet Philosophy
              </h2>
              <p className="mt-6 text-gray-600 leading-relaxed text-lg">
                Terrain and distance are not excuses. When you book a J&A Nexus rig, you are booking a guarantee. Our fleet of heavy-duty flatbeds and cargo trucks are engineered to transport raw materials, construction equipment, and containerized freight across the region without faltering.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Haulage Capabilities — 4-card grid with cyan borders */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-navy text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Haulage Capabilities
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {haulageCapabilities.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group relative rounded-xl border-2 border-cyan/20 bg-white p-6 shadow-sm hover:border-cyan/50 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.copy}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Fleet Maintenance — hotspot image overlay */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white text-center mb-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Fleet Maintenance & Reliability
          </motion.h2>
          <motion.p
            className="text-lg text-white/90 text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Breakdowns cost money, which is why we don&apos;t allow them. Our in-house maintenance division ensures every rig passes rigorous multi-point inspections before dispatch. Real-time GPS telematics monitor engine health and driver behavior 24/7.
          </motion.p>
          <FleetMaintenanceHotspots />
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
          <ServiceFAQAccordion items={transportationFAQs} />
        </div>
      </section>

      {/* Section 4: Request a Truck — dark-mode Deploy a Rig form */}
      <section className="py-20 md:py-28 bg-[#0f172a]">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-white text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Request a Truck
          </motion.h2>
          <p className="text-white/70 text-center mb-8">
            Origin, destination, cargo type, and payload. We&apos;ll deploy the right rig.
          </p>
          <DeployRigForm />
        </div>
      </section>
    </div>
  );
}

const FLEET_HOTSPOTS = [
  {
    id: "engine",
    top: "45%",
    left: "20%",
    label: "Powertrain Integrity",
    detail:
      "Multi-point diagnostics and engine health verified before every dispatch.",
    tooltipBelow: false,
  },
  {
    id: "chassis",
    top: "75%",
    left: "35%",
    label: "Load-Bearing Chassis",
    detail:
      "Rigorous axle, brake, and tire pressure inspections for maximum payload safety.",
    tooltipBelow: false,
  },
  {
    id: "telematics",
    top: "25%",
    left: "65%",
    label: "Telematics Link",
    detail:
      "24/7 GPS routing and driver behavior monitoring connected to command.",
    tooltipBelow: true,
  },
] as const;

const TRUCK_IMAGE_SRC =
  "https://images.unsplash.com/photo-1734903251828-b8d4c0423e56?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

function FleetMaintenanceHotspots() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative w-full max-w-4xl mx-auto"
    >
      {/* Base image: responsive, dark, cinematic truck */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border-2 border-cyan/20 shadow-2xl">
        <img
          src={TRUCK_IMAGE_SRC}
          alt="Heavy-duty truck — fleet maintenance focus"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.85] contrast-110"
        />
        <div className="absolute inset-0 bg-navy/40 pointer-events-none" />

        {/* Hotspot dots with radar ping + tooltips */}
        {FLEET_HOTSPOTS.map((hotspot) => (
          <HotspotDot
            key={hotspot.id}
            top={hotspot.top}
            left={hotspot.left}
            label={hotspot.label}
            detail={hotspot.detail}
            tooltipBelow={hotspot.tooltipBelow}
            isActive={activeId === hotspot.id}
            onActivate={() => setActiveId((prev) => (prev === hotspot.id ? null : hotspot.id))}
            onDeactivate={() => setActiveId(null)}
          />
        ))}
      </div>
    </motion.div>
  );
}

function HotspotDot({
  top,
  left,
  label,
  detail,
  isActive,
  tooltipBelow,
  onActivate,
  onDeactivate,
}: {
  top: string;
  left: string;
  label: string;
  detail: string;
  isActive: boolean;
  tooltipBelow?: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const tooltipPlacement = tooltipBelow
    ? "top-full mt-3 origin-top"
    : "bottom-full mb-3 origin-bottom";
  const arrowPlacement = tooltipBelow
    ? "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 border-l-2 border-t-2"
    : "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 border-r-2 border-b-2";

  return (
    <div
      className="absolute z-10"
      style={{ top, left, transform: "translate(-50%, -50%)" }}
    >
      {/* Radar ping rings */}
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-cyan pointer-events-none"
        style={{ width: 24, height: 24, marginLeft: -12, marginTop: -12 }}
        animate={{
          scale: [1, 2.5, 2.5],
          opacity: [0.6, 0, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          repeatDelay: 0.4,
        }}
      />
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-cyan pointer-events-none"
        style={{ width: 24, height: 24, marginLeft: -12, marginTop: -12 }}
        animate={{
          scale: [1, 2.5, 2.5],
          opacity: [0.5, 0, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          repeatDelay: 0.4,
          delay: 0.9,
        }}
      />

      {/* Clickable dot */}
      <button
        type="button"
        aria-label={label}
        aria-expanded={isActive}
        onClick={onActivate}
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        className="relative w-6 h-6 rounded-full bg-cyan border-2 border-white shadow-lg shadow-cyan/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-cyan"
          animate={{ scale: isActive ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 0.3 }}
        />
      </button>

      {/* Glassmorphic tooltip */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: tooltipBelow ? -4 : 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: tooltipBelow ? -4 : 4 }}
            transition={{ duration: 0.2 }}
            className={`absolute left-1/2 -translate-x-1/2 w-64 sm:w-72 pointer-events-none z-20 ${tooltipPlacement}`}
          >
            <div className="rounded-xl border-2 border-cyan/50 bg-navy/95 backdrop-blur-xl shadow-xl p-4 text-left">
              <p className="font-semibold text-white text-sm sm:text-base">
                {label}
              </p>
              <p className="mt-1 text-white/80 text-xs sm:text-sm leading-relaxed">
                {detail}
              </p>
            </div>
            <div
              className={`absolute w-4 h-4 rotate-45 border-cyan/50 bg-navy/95 ${arrowPlacement}`}
              aria-hidden
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
