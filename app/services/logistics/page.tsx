"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import {
  FileCheck,
  Warehouse,
  Ship,
  Route,
  ClipboardList,
  Package,
  Truck,
  MapPin,
} from "lucide-react";
import { ServiceFAQAccordion, type FAQItem } from "@/components/ServiceFAQAccordion";
import { LogisticsInquiryForm } from "@/components/ServiceForms";

const logisticsFAQs: FAQItem[] = [
  {
    question: "How long does customs clearance typically take at Tema Port?",
    answer:
      "While timelines vary by cargo type and current port congestion, our on-the-ground team specializes in pre-clearing documentation to minimize delays, often cutting standard waiting times by half.",
  },
  {
    question: "Do you offer warehousing before final distribution?",
    answer:
      "Yes. Our strategic location at Community 25, Golf Junction allows us to offer secure, short-term and long-term staging for your freight before it moves to its final destination.",
  },
];

const pillars = [
  {
    title: "Customs Brokerage & Clearance",
    copy: "Fast-tracking your cargo through regulatory red tape. Our local expertise at Tema Port means fewer holds and faster dispatch.",
    icon: FileCheck,
  },
  {
    title: "Strategic Warehousing",
    copy: "Located strategically at Community 25, our secure facilities offer short-term staging and long-term storage, bridging the gap between port arrival and final delivery.",
    icon: Warehouse,
  },
  {
    title: "Freight Forwarding",
    copy: "Coordinating multi-modal transport. Whether it arrives by sea or air, we manage the transfer to our land fleets without missing a single beat.",
    icon: Ship,
  },
  {
    title: "Route Optimization",
    copy: "Data-driven transit planning. We map the most efficient, secure routes across Ghana and cross-border territories to cut costs and transit times.",
    icon: Route,
  },
];

const processSteps = [
  {
    title: "Pre-Arrival Strategy",
    copy: "Filing documentation and clearing regulatory hurdles before the vessel even docks.",
    icon: ClipboardList,
  },
  {
    title: "Port Extraction",
    copy: "Rapid loading from the terminal directly to our heavy-duty fleet.",
    icon: Package,
  },
  {
    title: "Staging & Warehousing",
    copy: "Secure holding and inventory management at our Community 25 hub.",
    icon: Warehouse,
  },
  {
    title: "Final Mile Delivery",
    copy: "Precision deployment to your facility, fully tracked and accounted for.",
    icon: Truck,
  },
];

export default function LogisticsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "35%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.6], [1, 0]);

  const phiRef = useRef<HTMLElement>(null);
  const phiScroll = useScroll({
    target: phiRef,
    offset: ["start end", "end start"],
  });
  const phiOpacity = useTransform(phiScroll.scrollYProgress, [0.1, 0.35], [0, 1]);
  const phiY = useTransform(phiScroll.scrollYProgress, [0.1, 0.3], [32, 0]);

  return (
    <div className="min-h-screen">
      {/* Hero: cinematic parallax */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[560px] flex flex-col justify-center overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            y: heroY,
            backgroundImage: "url('https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        />
        <div className="absolute inset-0 bg-navy/60 bg-gradient-to-t from-navy/90 via-transparent to-navy/40" />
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
            Navigating the Complexities of West African Trade.
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            We act as your on-the-ground command center. From navigating rigorous customs protocols at Tema Port to warehousing and final-mile distribution, we eliminate bottlenecks.
          </motion.p>
        </motion.div>
      </section>

      {/* Section 1: Command Center Philosophy */}
      <section
        ref={phiRef}
        className="py-20 md:py-28 bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div style={{ opacity: phiOpacity, y: phiY }}>
              <h2 className="text-3xl md:text-4xl font-bold text-navy">
                The Command Center Philosophy
              </h2>
              <p className="mt-6 text-gray-600 leading-relaxed text-lg">
                In the logistics sector, friction costs money. At J&A Nexus Limited, we act as the shock absorbers for your supply chain. We don&apos;t just move boxes; we orchestrate complex trade movements, eliminate bureaucratic bottlenecks at the port, and ensure a seamless transition from sea to land.
              </p>
            </motion.div>
            <motion.div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
              <div className="absolute inset-0 bg-navy/30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Offerings: 3-column */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-navy text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Key Offerings
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Customs Clearance", copy: "Fast-tracking your cargo through regulatory red tape.", icon: FileCheck },
              { title: "Warehousing", copy: "Secure, scalable storage solutions right here in Community 25.", icon: Warehouse },
              { title: "Route Optimization", copy: "Data-driven transit planning to cut costs and delivery times.", icon: Route },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center"
                >
                  <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan mx-auto mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.copy}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Logistics Pillars - 4-col with 3D hover */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-navy text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Core Logistics Pillars
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <PillarCard
                  key={pillar.title}
                  title={pillar.title}
                  copy={pillar.copy}
                  icon={Icon}
                  index={i}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Tema Port Advantage - animated map */}
      <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white text-center mb-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The Tema Port Advantage
          </motion.h2>
          <motion.p
            className="text-lg text-white/90 text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Proximity is power. Being situated just minutes from major arterial highways and the port allows us to deploy strike teams for clearance and rapid dispatch before our competitors even turn their engines on.
          </motion.p>
          <TemaPortMap />
        </div>
      </section>

      {/* Section 4: Our Process - vertical timeline */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-navy text-center mb-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Process
          </motion.h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  className="relative pl-16 pb-12 last:pb-0"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="absolute left-0 w-12 h-12 rounded-full bg-cyan flex items-center justify-center text-white">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="text-xl font-semibold text-navy">{step.title}</h3>
                  <p className="mt-2 text-gray-600">{step.copy}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-navy mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <ServiceFAQAccordion items={logisticsFAQs} />
        </div>
      </section>

      {/* Logistics lead-capture form */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-white text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Logistics inquiry
          </motion.h2>
          <p className="text-white/80 text-center mb-8">
            Tell us about your supply chain needs. Our team will get back to you.
          </p>
          <LogisticsInquiryForm />
        </div>
      </section>
    </div>
  );
}

function PillarCard({
  title,
  copy,
  icon: Icon,
  index,
}: {
  title: string;
  copy: string;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hovered, setHovered] = useState(false);
  const spring = { stiffness: 300, damping: 25 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), spring);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    x.set(relX);
    y.set(relY);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-full flex flex-col"
    >
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          boxShadow: hovered ? "0 0 0 2px rgba(0,160,227,0.5), 0 0 20px rgba(0,160,227,0.2)" : "none",
        }}
      />
      <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center text-cyan mb-4">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-navy mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed flex-1">{copy}</p>
    </motion.div>
  );
}

function TemaPortMap() {
  return (
    <motion.div
      className="relative max-w-2xl mx-auto aspect-[4/3] rounded-2xl overflow-hidden border-2 border-cyan/30 bg-navy/80"
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2 text-cyan">
            <MapPin className="w-8 h-8" />
            <span className="font-semibold">Tema Port</span>
          </div>
          <motion.div
            className="hidden sm:block w-16 h-0.5 bg-cyan/60"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ transformOrigin: "left" }}
          />
          <motion.div
            className="sm:hidden w-0.5 h-8 bg-cyan/60"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ transformOrigin: "top" }}
          />
          <div className="flex items-center gap-2 text-cyan">
            <Truck className="w-8 h-8" />
            <span className="font-semibold">Golf Junction Hub</span>
          </div>
        </div>
      </div>
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        Community 25, Tema
      </motion.div>
    </motion.div>
  );
}
