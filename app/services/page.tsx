"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Container, Fuel, Package } from "lucide-react";

const HERO_LOGISTICS =
  "https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const HERO_ENERGY =
  "https://images.unsplash.com/photo-1656988826404-bbb5ccb779bc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const HERO_PACKAGING =
  "https://images.unsplash.com/photo-1590497008432-598f04441de8?q=80&w=1391&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const services = [
  {
    slug: "logistics",
    title: "Precision Logistics",
    description: "End-to-end supply chain orchestration and customs clearance.",
    href: "/services/logistics",
    image: HERO_LOGISTICS,
    fallback: "linear-gradient(135deg, #1d2753 0%, #2d3a6b 100%)",
  },
  {
    slug: "transportation",
    title: "Heavy-Duty Transportation",
    description: "Versatile flatbeds and cargo transit for rugged terrains.",
    href: "/services/transportation",
    image: HERO_LOGISTICS,
    fallback: "linear-gradient(135deg, #1d2753 0%, #2d3a6b 80%, #1d2753 100%)",
  },
  {
    slug: "energy-haulage",
    title: "Energy Products Haulage",
    description: "Certified, highly-secure transport for volatile and sensitive cargo.",
    href: "/services/energy-haulage",
    image: HERO_ENERGY,
    fallback: "linear-gradient(135deg, #0a1628 0%, #1d2753 50%, #00a0e3 100%)",
  },
  {
    slug: "packaging",
    title: "Industrial Packaging",
    description: "Heavy-duty crating and weather-proof protection for transit.",
    href: "/services/packaging",
    image: HERO_PACKAGING,
    fallback: "linear-gradient(135deg, #1d2753 0%, #00a0e3 50%, #1d2753 100%)",
  },
];

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  logistics: Truck,
  transportation: Container,
  "energy-haulage": Fuel,
  packaging: Package,
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[320px] flex flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${HERO_LOGISTICS}')`,
            background: "linear-gradient(135deg, #0a1628 0%, #1d2753 70%, #0a1628 100%)",
          }}
        />
        <div className="absolute inset-0 bg-navy/70 bg-cyan/20" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Comprehensive Supply Chain Solutions.
          </motion.h1>
          <motion.p
            className="mt-4 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            From port clearance to the final mile, explore our specialized divisions engineered for West Africa&apos;s heavy industries.
          </motion.p>
        </div>
      </section>

      {/* Capabilities Grid - 2x2 */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service) => {
              const Icon = icons[service.slug];
              return (
                <Link key={service.slug} href={service.href} className="group block">
                  <motion.article
                    className="relative aspect-[4/3] min-h-[280px] rounded-2xl overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${service.image}')`,
                        background: service.fallback,
                      }}
                    />
                    <div className="absolute inset-0 bg-navy/75 transition-colors duration-300 group-hover:bg-navy/40" />
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                      <div className="w-14 h-14 rounded-xl bg-cyan/20 flex items-center justify-center text-cyan mb-4 transition-colors group-hover:bg-cyan/30">
                        {Icon && <Icon className="w-7 h-7" />}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-white transition-colors group-hover:text-cyan">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-white/85 group-hover:text-white/95">
                        {service.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan">
                        Explore Division
                        <span aria-hidden>→</span>
                      </span>
                    </div>
                  </motion.article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 md:py-20 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl md:text-2xl text-white/95 font-medium">
            Not sure which service fits your cargo? Let our dispatch team route it for you.
          </p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex items-center px-6 py-3 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light transition-colors shadow-lg"
          >
            Request a Custom Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
