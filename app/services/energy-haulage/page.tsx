"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield } from "lucide-react";
import { ServiceFAQAccordion, type FAQItem } from "@/components/ServiceFAQAccordion";
import { EnergyTankerInquiryForm } from "@/components/ServiceForms";

const energyHaulageFAQs: FAQItem[] = [
  {
    question: "What safety certifications do your tanker operators hold?",
    answer:
      "Our operators undergo rigorous, continuous training in hazmat handling, defensive driving, and emergency spill response, strictly adhering to national energy commission standards.",
  },
  {
    question: "Can we track our volatile cargo in real-time?",
    answer:
      "Yes. Every tanker in our energy fleet is equipped with advanced GPS and telematics, allowing our command center—and you—to know exactly where your product is at all times.",
  },
];

const complianceCards = [
  {
    title: "Regulatory Mastery",
    copy: "Strict adherence to National Petroleum Authority (NPA) and Environmental Protection Agency (EPA) standards. Fully licensed, fully insured.",
  },
  {
    title: "Elite Operator Training",
    copy: "Our drivers are not just drivers; they are certified Hazmat handlers continuously trained in defensive driving, spill containment, and emergency response.",
  },
  {
    title: "Specialized Tanker Fleet",
    copy: "A modern fleet engineered specifically for bulk liquid transit, featuring anti-roll technology, advanced valve systems, and secure vapor recovery.",
  },
];

export default function EnergyHaulagePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.6], [1, 0]);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Hero: tanker at twilight, cyan + red accents */}
      <section
        ref={heroRef}
        className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            y: heroY,
            backgroundImage: "url('https://images.unsplash.com/photo-1656988826404-bbb5ccb779bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-transparent to-cyan-950/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-transparent to-transparent" />
        <div className="absolute inset-0 border-t border-cyan/40 border-b border-red-500/30" />
        <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,160,227,0.08)]" />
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
            Zero Margin for Error.
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Certified, highly-secure transport for volatile energy products. We move the region&apos;s fuel with absolute precision.
          </motion.p>
        </motion.div>
      </section>

      {/* Section 1: The Safety First Philosophy — text left, image right */}
      <section className="py-20 md:py-28 bg-[#0f172a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                The Safety First Philosophy
              </h2>
              <p className="mt-6 text-white/80 leading-relaxed text-lg">
                Transporting fuels, chemicals, and volatile energy products requires an uncompromising culture of safety. At J&A Nexus, safety isn&apos;t a checklist—it&apos;s our operational baseline. We provide certified operators and highly-specialized tankers designed to move hazardous cargo securely across Ghana and beyond.
              </p>
            </motion.div>
            <motion.div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-cyan/20"
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1656988826404-bbb5ccb779bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
              <div className="absolute inset-0 bg-navy/50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Compliance & Certification Grid — 3 cards with shield icons */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white text-center mb-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Compliance & Certification
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {complianceCards.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="rounded-xl border-2 border-cyan/30 bg-white/5 p-6 text-center backdrop-blur-sm"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan/20 flex items-center justify-center text-cyan mx-auto mb-4">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Command Center — glassmorphic dashboard overlay */}
      <section className="py-20 md:py-28 bg-[#0a0a0f]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The Command Center
          </motion.h2>
          <motion.p
            className="text-lg text-white/80 text-center max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Track every drop. Every tanker is equipped with advanced telematics. Our 24/7 command center monitors vehicle speed, route deviations, and driver fatigue, ensuring your product arrives intact and on time.
          </motion.p>
          <CommandCenterDashboard />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-[#0f172a]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-white mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <ServiceFAQAccordion items={energyHaulageFAQs} />
        </div>
      </section>

      {/* Section 4: Energy Transport Inquiry — high-contrast form */}
      <section className="py-20 md:py-28 bg-navy border-t border-cyan/20">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-white text-center mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Energy Transport Inquiry
          </motion.h2>
          <p className="text-white/80 text-center mb-8">
            Specify material type, volume, and route. We&apos;ll confirm tanker availability and compliance.
          </p>
          <EnergyTankerInquiryForm />
        </div>
      </section>
    </div>
  );
}

function CommandCenterDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-cyan/30"
    >
      {/* Base screen: map background */}
      <div className="relative w-full h-80 sm:h-96 bg-[#0a1628]">
        {/* Map-style background */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1569336415962-a4bd9f61cd52?q=80&w=1170&auto=format&fit=crop'), linear-gradient(180deg, #0d2137 0%, #0a1628 50%, #071018 100%)",
          }}
        />
        <div className="absolute inset-0 bg-navy/30 pointer-events-none" />

        {/* HUD 1 — Top left: pill, blinking green dot + LIVE TELEMATICS | Signal: 98% */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-navy/80 backdrop-blur-md border border-white/10 px-4 py-2">
          <motion.span
            className="relative flex h-2 w-2 rounded-full bg-emerald-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span className="text-xs font-medium text-white/95 tracking-wide">
            LIVE TELEMATICS | Signal: 98%
          </span>
        </div>

        {/* Center: radar ping + cyan dot */}
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          {/* Sonar rings */}
          <motion.span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan"
            style={{ width: 24, height: 24, marginLeft: -12, marginTop: -12 }}
            animate={{
              scale: [1, 3, 3],
              opacity: [0.7, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 0.3,
            }}
          />
          <motion.span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan"
            style={{ width: 24, height: 24, marginLeft: -12, marginTop: -12 }}
            animate={{
              scale: [1, 3, 3],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 0.3,
              delay: 1,
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan border-2 border-white shadow-lg shadow-cyan/50"
            style={{ marginLeft: -6, marginTop: -6 }}
          />
        </div>

        {/* HUD 2 — Near radar: data card Unit T-402, Speed, Status */}
        <div className="absolute left-1/2 top-1/2 z-20 w-56 -translate-x-[calc(50%+5rem)] -translate-y-1/2 rounded-xl bg-navy/80 backdrop-blur-md border border-white/10 p-3 shadow-xl">
          <p className="text-[10px] uppercase tracking-wider text-cyan/90 font-semibold">
            Unit: T-402 (Energy Tanker)
          </p>
          <p className="mt-1 text-sm font-mono text-white">Speed: 68 km/h</p>
          <p className="mt-0.5 text-xs text-emerald-400 font-medium">Secure — No Deviations</p>
          {/* Pointer to radar */}
          <div
            className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 translate-x-full border-y-[6px] border-l-[8px] border-y-transparent border-l-cyan/40"
            aria-hidden
          />
        </div>

        {/* HUD 3 — Bottom right: wider metrics panel */}
        <div className="absolute bottom-4 right-4 z-10 rounded-xl bg-navy/80 backdrop-blur-md border border-white/10 px-4 py-3">
          <p className="text-xs font-medium text-white/95">
            Driver Fatigue: Optimal | ETA: 2h 14m
          </p>
        </div>
      </div>
    </motion.div>
  );
}
