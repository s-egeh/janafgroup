"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SLIDER_IMAGES = [
  "https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1656988826404-bbb5ccb779bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const slides = [
  {
    id: 0,
    backgroundImage: `url('${SLIDER_IMAGES[0]}')`,
    fallbackBg: "linear-gradient(135deg, #1d2753 0%, #2d3a6b 50%, #1d2753 100%)",
    headline: "Rooted in Tema. Built for the Long Haul.",
    subheadline:
      "We don't just move cargo; we keep the arteries of industry flowing. Situated strategically at Golf Junction, Tema Community 25, JANAF Unified Group bridges the gap between the port and the hinterland. We are a team of logistics veterans, drivers, and supply chain problem-solvers who know that in this business, excuses don't deliver freight. Results do.",
  },
  {
    id: 1,
    backgroundImage: `url('${SLIDER_IMAGES[1]}')`,
    fallbackBg: "linear-gradient(135deg, #0a1628 0%, #1d2753 50%, #00a0e3 100%)",
    headline: "Fueling the Region.",
    subheadline:
      "Certified tanker fleets for volatile and sensitive energy cargo.",
  },
  {
    id: 2,
    backgroundImage: `url('${SLIDER_IMAGES[2]}')`,
    fallbackBg: "linear-gradient(135deg, #1d2753 0%, #00a0e3 50%, #1d2753 100%)",
    headline: "Fortified Transit.",
    subheadline:
      "Industrial-grade packaging that survives the toughest routes.",
  },
];

const textVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.1,
      type: "spring",
      stiffness: 120,
      damping: 14,
    },
  }),
};

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <section
      id="home"
      className="relative h-[100vh] min-h-[560px] w-full overflow-hidden"
    >
      {/* Background: crossfade on change + Ken Burns (slow scale) on active slide */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat origin-center"
            style={{
              backgroundImage: `${slide.backgroundImage}, ${slide.fallbackBg}`,
            }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{
              opacity: 1,
              scale: [1, 1.06],
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: {
                delay: 0.5,
                duration: 12,
                repeat: Infinity,
                repeatType: "reverse",
              },
            }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-navy/60" />
      </div>

      {/* Content: staggered bottom-up with spring bounce */}
      <div className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="space-y-4 sm:space-y-5"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.1, delayChildren: 0.05 },
              },
            }}
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight"
              variants={textVariants}
              custom={0}
            >
              {slide.headline}
            </motion.h1>
            <motion.p
              className="text-lg sm:text-xl text-white/90 max-w-2xl"
              variants={textVariants}
              custom={1}
            >
              {slide.subheadline}
            </motion.p>
            <motion.div variants={textVariants} custom={2}>
              <a
                href="#contact"
                className="inline-flex items-center px-6 py-3 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light text-center transition-colors shadow-lg"
              >
                Get a Quote
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((s) => (
          <button
            type="button"
            key={s.id}
            onClick={() => setCurrent(s.id)}
            className={`h-2 rounded-full transition-all duration-300 ${
              s.id === current ? "w-8 bg-cyan" : "w-2 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${s.id + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
