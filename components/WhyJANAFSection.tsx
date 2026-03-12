"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const points = [
  {
    title: "The Golf Junction Advantage",
    body: "Minutes away from major arterial highways and the Tema Port. We cut down transit times before the engine even starts.",
  },
  {
    title: "Uncompromising Safety",
    body: "For our energy haulage, safety isn't a checklist—it's a culture. Fully insured, compliant, and rigorously inspected.",
  },
  {
    title: "Real-Time Accountability",
    body: "No guessing games. You get direct communication and transparent tracking from pickup to drop-off.",
  },
];

export function WhyJANAFSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const lineProgress = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0, 1, 1]);

  return (
    <section
      id="why-jandnexus"
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-hidden"
    >
      {/* Background: image + overlay. Add public/why-janaf-trucks.mp4 for optional looping video. */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        />
        <div className="absolute inset-0 bg-navy/85 bg-gradient-to-b from-cyan/20 via-transparent to-navy/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          The J&A Nexus Advantage
        </motion.h2>

        <div className="relative">
          {/* Vertical timeline line that draws on scroll */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-cyan rounded-full"
              style={{
                height: "100%",
                scaleY: lineProgress,
                transformOrigin: "top",
              }}
            />
          </div>

          <ul className="space-y-12 md:space-y-16">
            {points.map((point, i) => (
              <motion.li
                key={point.title}
                className="relative pl-16 md:pl-20"
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 22,
                  delay: 0.1,
                }}
              >
                <span className="absolute left-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-cyan/20 border-2 border-cyan flex items-center justify-center text-cyan font-bold text-lg">
                  {i + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">
                  {point.title}
                </h3>
                <p className="text-white/90 leading-relaxed">{point.body}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
