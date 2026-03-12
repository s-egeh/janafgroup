"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const headline = "Rooted in Tema. Built for the Long Haul.";
const bodyText =
  "We don't just move cargo; we keep the arteries of industry flowing. Situated strategically at Golf Junction, Tema Community 25, J&A Nexus Limited bridges the gap between the port and the hinterland. We are a team of logistics veterans, drivers, and supply chain problem-solvers who know that in this business, excuses don't deliver freight. Results do.";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "8%", "0%"]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text: scroll-reveal from left */}
          <div className="order-2 md:order-1">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-navy"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
            >
              {headline}
            </motion.h2>
            <motion.p
              className="mt-4 text-gray-600 leading-relaxed"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 20,
                delay: 0.1,
              }}
            >
              {bodyText}
            </motion.p>
          </div>

          {/* Image with parallax (moves slower than scroll) */}
          <motion.div
            className="order-1 md:order-2 relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl"
            style={{ y: imageY }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
              }}
            />
            <div className="absolute inset-0 bg-navy/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
