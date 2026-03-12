"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import type { MotionValue } from "framer-motion";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { Linkedin, Mail, MapPin, X } from "lucide-react";
import { AboutCursor } from "@/components/AboutCursor";
import { ParticleGlobe } from "@/components/ParticleGlobe";
// Wrap with <LenisScroll> after npm install lenis for buttery smooth scroll

// Optional: npm install react-parallax-tilt and wrap leader cards with <Tilt> for 3D glassmorphism
const Tilt: React.ComponentType<{ children: React.ReactNode }> | null = null;

// —— Hero: Video-through-J&A NEXUS text mask, scale on scroll ——
function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 12]);
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.25], [0, 60]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[560px] flex flex-col justify-center overflow-hidden"
    >
      {/* Full video/image background (revealed as text scales away) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-navy"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1720811559395-3ed8d1b16649?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      />
      <div className="absolute inset-0 bg-navy/40" />

      {/* Video visible only through J&A NEXUS text; scales up on scroll to reveal full bg */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ scale: textScale, opacity: textOpacity }}
      >
        <div
          className="w-full h-full flex items-center justify-center bg-cover bg-center bg-clip-text text-transparent bg-navy"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1720811559395-3ed8d1b16649?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        >
          <span className="text-[clamp(6rem,25vw,18rem)] font-black tracking-tighter leading-none select-none">
            J&A NEXUS
          </span>
        </div>
      </motion.div>

      {/* Headline + subheadline */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-lg"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Rooted in Tema. Built for the Continent.
        </motion.h1>
        <motion.p
          className="mt-6 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          We are the architects of the West African supply chain. Unifying logistics, transport, and energy haulage under one banner of uncompromising excellence.
        </motion.p>
      </motion.div>
    </section>
  );
}

// —— Genesis: Dark section, flashlight cursor glow + line-by-line scroll ——
const genesisLines = [
  "J&A Nexus Limited was not built in a boardroom.",
  "It was built on the road, at the port, and in the trenches of the logistics industry.",
  "We recognized a critical gap in the market: the need for a single, unified entity that could handle customs clearance, heavy-duty transit, and volatile energy haulage without outsourcing the responsibility.",
  "Today, we are that entity.",
];

function GenesisSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setCursor({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#0a0e1a] overflow-hidden"
    >
      <div
        ref={containerRef}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Flashlight: radial gradient following cursor */}
        <div
          className="pointer-events-none absolute inset-0 -mx-4 md:-mx-6 lg:-mx-8 h-full min-h-[400px] opacity-60"
          style={{
            background: `radial-gradient(circle 280px at ${cursor.x * 100}% ${cursor.y * 100}%, rgba(0,160,227,0.35) 0%, transparent 55%)`,
          }}
        />
        <h2 className="sr-only">The Genesis</h2>
        <div className="relative space-y-8 md:space-y-10">
          {genesisLines.map((line, i) => {
            const lineProgress = useTransform(
              scrollYProgress,
              [0.05 + i * 0.1, 0.18 + i * 0.1, 0.4 + i * 0.1],
              [0, 0, 1]
            );
            return (
              <GenesisLine key={i} line={line} lineProgress={lineProgress} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GenesisLine({
  line,
  lineProgress,
}: {
  line: string;
  lineProgress: MotionValue<number>;
}) {
  const opacity = useTransform(lineProgress, [0, 1], [0.2, 1]);
  const y = useTransform(lineProgress, [0, 1], [28, 0]);

  return (
    <motion.p
      className="text-xl md:text-2xl lg:text-3xl font-bold text-white/90 leading-tight"
      style={{ opacity, y }}
    >
      {line}
    </motion.p>
  );
}

// —— Command Team: Executive showcase with Read Full Bio modals ——
const leadership = [
  {
    name: "Jeffery Owusu Nyarko",
    title: "Chief Executive Officer (CEO)",
    initials: "JON",
    image: "/jeff.jpg",
    cardQuote:
      "Under his stewardship, J&A Nexus Limited has forged key partnerships, expanding our heavy haulage footprint across Ghana.",
    fullBio:
      "Jeffery Owusu Nyarko provides visionary leadership and strategic direction across J&A Nexus's logistics, heavy-duty transportation, and energy haulage operations. Under his stewardship, the group has forged key partnerships with leading industrial and energy sector players, rapidly expanding its footprint across Ghana. Driven by his multidisciplinary background in IT architecture and healthcare, Jeffery integrates diverse perspectives into the logistics sector, spearheading innovative tech-driven operational efficiency and advanced health-safety protocols. He holds a Bachelor's degree in Psychology from the University of Ghana, alongside prestigious technical certifications including AWS Certified Solutions Architect and CCNA, reflecting his commitment to technical excellence and sustainable growth.",
    linkedin: "#",
    email: "ceo@jandnexus.com",
  },
  {
    name: "Afua Konadu",
    title: "Chief Financial Officer (CFO)",
    initials: "AK",
    image: "/afua.jpg",
    cardQuote:
      "Afua brings a unique, holistic perspective to financial leadership—one that prioritizes innovation, occupational health, and integrity.",
    fullBio:
      "Afua Konadu leads J&A Nexus Limited's financial strategy, operations, and sustainable growth initiatives. With a powerful foundation bridging finance and healthcare, Afua ensures that our financial wellness goes hand-in-hand with the physical safety of our fleet operators. A board-certified Family Nurse Practitioner (FNP-C) and a licensed financial advisor, she champions an integrated approach to corporate leadership. Her expertise ensures that J&A Nexus maintains robust financial stability while deeply investing in the health, safety, and training of our workforce in a high-risk industry. She is a recipient of the Massachusetts Nurses Association Award for excellence in leadership.",
    linkedin: "#",
    email: "cfo@jandnexus.com",
  },
  {
    name: "Jennifer Nyarko",
    title: "General Manager & HR",
    initials: "JN",
    image: "/jenn.jpg",
    cardQuote:
      "Jennifer is the organizational backbone, ensuring J&A Nexus operates efficiently and maintains an uncompromising culture of professionalism.",
    fullBio:
      "Jennifer Nyarko serves as the General Manager and Head of Human Resources, acting as the operational anchor of J&A Nexus Limited. She oversees all critical administrative functions, driving rigorous policy development, elite talent acquisition, and fleet team building. Her hands-on expertise ensures that J&A Nexus operates with maximum efficiency behind the scenes, fostering a culture of continuous improvement, safety compliance, and professional growth. Jennifer is deeply dedicated to supporting both our on-the-ground dispatch staff and our corporate clients, ensuring a seamless, high-performance experience at every touchpoint.",
    linkedin: "#",
    email: "hr@jandnexus.com",
  },
];

function BioModal({
  person,
  onClose,
}: {
  person: (typeof leadership)[0];
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        className="relative w-full max-w-lg max-h-[85vh] overflow-hidden rounded-2xl border border-cyan/30 bg-navy/95 backdrop-blur-xl shadow-2xl shadow-black/40"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 overflow-y-auto max-h-[85vh]">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white">
                {person.name}
              </h3>
              <p className="text-cyan font-medium mt-1">{person.title}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-white/90 leading-relaxed text-sm md:text-base">
            {person.fullBio}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CommandTeamSection() {
  const [modalPerson, setModalPerson] = useState<(typeof leadership)[0] | null>(null);

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          className="text-lg md:text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Leadership that knows the road. Our command team is comprised of industry veterans, supply chain engineers, and seasoned dispatchers.
        </motion.p>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {leadership.map((person, i) => (
            <LeaderCard
              key={person.name}
              person={person}
              index={i}
              onReadBio={() => setModalPerson(person)}
            />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {modalPerson && (
          <BioModal
            person={modalPerson}
            onClose={() => setModalPerson(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function LeaderCard({
  person,
  index,
  onReadBio,
}: {
  person: (typeof leadership)[0];
  index: number;
  onReadBio: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left - rect.width / 2) / (rect.width / 2),
        y: (e.clientY - rect.top - rect.height / 2) / (rect.height / 2),
      });
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  const card = (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden bg-white shadow-xl border-2 border-transparent transition-all duration-300"
      whileHover={{
        y: -10,
        boxShadow: "0 30px 60px -15px rgba(0, 160, 227, 0.3)",
        borderColor: "rgba(0, 160, 227, 0.5)",
      }}
    >
      <div className="relative w-full aspect-[4/5] min-h-[280px] overflow-hidden bg-navy">
        {!imgError ? (
          <Image
            src={person.image}
            alt={person.name}
            fill
            className={`object-cover transition-all duration-500 ${
              hovered ? "grayscale-0 scale-105" : "grayscale"
            }`}
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 100vw"
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-navy text-white/80">
            <span className="text-5xl font-bold tracking-wider">{person.initials}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <motion.div
          className="absolute bottom-0 left-0 right-0 p-4 flex flex-col items-center gap-3 backdrop-blur-xl bg-white/10 border-t border-white/20"
          initial={{ y: 24, opacity: 0 }}
          animate={{
            y: hovered ? 0 : 24,
            opacity: hovered ? 1 : 0,
            x: hovered ? mouse.x * 8 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          <div className="flex justify-center gap-2">
            <a
              href={person.linkedin}
              data-cursor-hover
              className="p-2.5 rounded-full bg-white/20 text-white hover:bg-cyan hover:text-navy transition-colors"
              aria-label={`${person.name} on LinkedIn`}
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${person.email}`}
              data-cursor-hover
              className="p-2.5 rounded-full bg-white/20 text-white hover:bg-cyan hover:text-navy transition-colors"
              aria-label={`Email ${person.name}`}
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-navy">{person.name}</h3>
        <p className="text-cyan font-medium mt-1">{person.title}</p>
        <p className="text-gray-600 text-sm mt-3 line-clamp-3">{person.cardQuote}</p>
        <motion.button
          type="button"
          onClick={onReadBio}
          data-cursor-hover
          className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold text-cyan border-2 border-cyan/50 hover:bg-cyan hover:text-white transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Read Full Bio
        </motion.button>
      </div>
    </motion.article>
  );

  if (Tilt) {
    return <Tilt>{card}</Tilt>;
  }
  return card;
}

// —— Timeline: asphalt texture, truck, shockwave, slide-in ——
const milestones = [
  { phase: "Phase 1", year: "The Foundation", body: "Established headquarters at Golf Junction, Tema Community 25, securing our strategic foothold near the port." },
  { phase: "Phase 2", year: "Fleet Expansion", body: "Deployed our first dedicated fleet of heavy-duty flatbeds, transitioning from pure logistics to physical asset ownership." },
  { phase: "Phase 3", year: "Energy Division", body: "Acquired specialized tankers and achieved NPA certification to safely transport volatile fuels and chemicals." },
  { phase: "Phase 4", year: "The Unified Group", body: "Consolidated all divisions under the J&A Nexus Limited banner, offering end-to-end supply chain mastery." },
];

function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const truckY = useTransform(scrollYProgress, [0.06, 0.22, 0.48, 0.74, 0.96], ["0%", "25%", "50%", "75%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#1a1d24] relative overflow-hidden"
    >
      {/* Subtle moving asphalt texture */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)`,
          backgroundSize: "60px 60px",
          animation: "asphaltMove 20s linear infinite",
        }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white text-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Journey
        </motion.h2>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 rounded-full bg-gray-600/60" />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 z-10 w-14 h-14 flex items-center justify-center"
            style={{ top: truckY }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-10 h-10 text-cyan drop-shadow-[0_0_12px_rgba(0,160,227,0.8)]"
              style={{ transform: "rotate(90deg)" }}
            >
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
              <path d="M15 18h2" />
              <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
            </svg>
          </motion.div>

          <ul className="space-y-24 md:space-y-28">
            {milestones.map((m, i) => (
              <TimelineMilestone key={m.year} milestone={m} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TimelineMilestone({
  milestone,
  index,
}: {
  milestone: (typeof milestones)[0];
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const isInView = useInView(ref, { amount: 0.35, once: true });
  const isLeft = index % 2 === 0;

  return (
    <motion.li
      ref={ref}
      className={`relative flex items-center gap-8 md:gap-12 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.1 }}
    >
      {/* Cyan shockwave when milestone in view */}
      {isInView && (
        <motion.span
          className="absolute left-1/2 top-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan"
          initial={{ scale: 0.5, opacity: 1 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          aria-hidden
        />
      )}
      <div className="flex-1 md:max-w-[48%]">
        <span className="text-sm font-semibold text-cyan/90 uppercase tracking-wider">
          {milestone.phase}
        </span>
        <h3 className="text-xl md:text-2xl font-bold text-white mt-1 mb-2">
          {milestone.year}
        </h3>
        <p className="text-white/80 text-lg leading-relaxed">{milestone.body}</p>
      </div>
    </motion.li>
  );
}

// —— Safety: Particle globe + count-up (Framer Motion fallback when react-countup not installed) ——
function SafeCountUp({
  value,
  suffix,
  isInView,
}: {
  value: number;
  suffix: string;
  isInView: boolean;
}) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 50, damping: 25 });
  const display = useTransform(spring, (v) =>
    value === 24 ? (v < 24 ? `${Math.round(v)}/7` : "24/7") : `${Math.round(v)}${suffix}`
  );
  useEffect(() => {
    motionValue.set(isInView ? value : 0);
  }, [isInView, value, motionValue]);
  return <motion.span>{display}</motion.span>;
}

const safetyStats = [
  { kind: "text" as const, text: "Zero", label: "Critical Spills in Transit" },
  { kind: "count" as const, value: 100, suffix: "%", label: "Fleet GPS & Telematics Monitored" },
  { kind: "count" as const, value: 24, suffix: "/7", label: "Real-Time Dispatch Accountability" },
];

function SafetySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 20h40M20 0v40' stroke='%23fff' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="flex justify-center order-2 lg:order-1"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <ParticleGlobe />
          </motion.div>
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <motion.p
              className="text-xl md:text-2xl text-white/90 max-w-xl mx-auto lg:mx-0 mb-14"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              In our line of work, especially energy haulage, safety isn&apos;t a policy. It&apos;s our operational religion. We protect our people, your cargo, and the environment.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
              {safetyStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-4xl md:text-5xl font-bold text-cyan tabular-nums">
                    {stat.kind === "text" ? (
                      stat.text
                    ) : (
                      <SafeCountUp
                        value={stat.value}
                        suffix={stat.suffix}
                        isInView={isInView}
                      />
                    )}
                  </p>
                  <p className="mt-2 text-white/80 font-medium text-sm md:text-base">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// —— CTA: Magnetic button + liquid cyan, radar marker ——
function StrategicHubCTA() {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 180) {
        const pull = (1 - dist / 180) * 0.4;
        setMouse({ x: (dx / dist) * pull * 24, y: (dy / dist) * pull * 24 });
      } else {
        setMouse({ x: 0, y: 0 });
      }
    };
    const onLeave = () => setMouse({ x: 0, y: 0 });
    window.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            className="relative flex items-center justify-center min-h-[280px] md:min-h-[360px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative w-52 h-52 md:w-72 md:h-72 rounded-full bg-cyan/10 border-2 border-cyan/30 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyan/50"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border border-cyan/40"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              <MapPin className="w-16 h-16 md:w-20 md:h-20 text-cyan relative z-10" strokeWidth={2} />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-sm font-semibold text-navy whitespace-nowrap">
                Tema, Community 25
              </span>
            </div>
          </motion.div>
          <div>
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Operate at the Speed of Industry.
            </motion.h2>
            <motion.p
              className="mt-6 text-lg text-gray-600 leading-relaxed"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Our headquarters at Community 25 isn&apos;t just an office; it&apos;s a strategic launchpad. By sitting at the nexus of major highways and the Tema Port, we cut out the middleman and the delays.
            </motion.p>
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                ref={btnRef}
                href="/contact"
                data-cursor-hover
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative overflow-hidden inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-navy transition-all duration-300"
                style={{
                  transform: `translate(${mouse.x}px, ${mouse.y}px)`,
                  background: hovered
                    ? "linear-gradient(135deg, #00a0e3 0%, #4dc8f7 50%, #00a0e3 100%)"
                    : "rgb(0, 160, 227)",
                  backgroundSize: "200% 200%",
                  boxShadow: hovered ? "0 0 30px rgba(0, 160, 227, 0.5)" : "0 4px 14px rgba(0, 160, 227, 0.35)",
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Visit the Command Center
                </span>
                {hovered && (
                  <motion.span
                    className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                )}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutCursor />
      <AboutHero />
      <GenesisSection />
      <CommandTeamSection />
      <TimelineSection />
      <SafetySection />
      <StrategicHubCTA />
    </div>
  );
}
