"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";
import { Footer } from "@/components/Footer";

const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/#why-jandnexus", label: "Why J&A Nexus" },
  { href: "/contact", label: "Contact" },
];

const servicesDropdownLinks = [
  { href: "/services", label: "View All Services" },
  { href: "/services/logistics", label: "Precision Logistics" },
  { href: "/services/transportation", label: "Heavy-Duty Transportation" },
  { href: "/services/energy-haulage", label: "Energy Products Haulage" },
  { href: "/services/packaging", label: "Industrial Packaging" },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b border-cyan/20 transition-all duration-300 ${
          scrolled
            ? "bg-navy/80 backdrop-blur-xl shadow-lg shadow-black/10"
            : "bg-navy/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/#home" className="flex-shrink-0 flex items-center gap-2 group">
              <motion.span
                className="block"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Image
                  src="/Nexus.png"
                  alt="J&A Nexus Limited"
                  width={180}
                  height={48}
                  className="h-10 w-auto md:h-12 object-contain object-left"
                  priority
                />
              </motion.span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.slice(0, 2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-white/90 hover:text-cyan hover:bg-cyan/10 rounded-lg transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="relative group/dd">
                <button
                  type="button"
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-medium text-white/90 hover:text-cyan hover:bg-cyan/10 rounded-lg transition-colors duration-200"
                  aria-expanded="false"
                  aria-haspopup="true"
                  aria-label="Services menu"
                >
                  Services
                  <svg className="w-4 h-4 ml-0.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute left-0 top-full pt-1 opacity-0 invisible group-hover/dd:opacity-100 group-hover/dd:visible transition-all duration-200">
                  <div className="min-w-[220px] rounded-xl border border-cyan/20 bg-navy/95 backdrop-blur-xl shadow-xl shadow-black/20 py-2">
                    {servicesDropdownLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block px-4 py-2.5 text-sm text-white/90 hover:text-cyan hover:bg-cyan/10 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              {navLinks.slice(2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-white/90 hover:text-cyan hover:bg-cyan/10 rounded-lg transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/contact"
                className="relative overflow-hidden inline-flex items-center px-5 py-2.5 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light text-sm transition-colors duration-200 group/btn"
              >
                <span className="relative z-10">Get a Quote</span>
                <span
                  className="absolute inset-0 z-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  aria-hidden
                />
              </Link>
            </div>
            <div className="md:hidden flex items-center">
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>
      <main className="pt-16 md:pt-20">{children}</main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}

function MobileMenu() {
  return (
    <details className="group">
      <summary className="list-none cursor-pointer p-2 text-white/90 hover:text-cyan">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </summary>
      <div className="absolute top-full left-0 right-0 bg-navy/95 backdrop-blur-xl border-b border-cyan/20 py-2 px-4 flex flex-col gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-3 py-2 text-sm font-medium text-white/90 hover:text-cyan hover:bg-cyan/10 rounded-lg"
          >
            {link.label}
          </Link>
        ))}
        <div className="border-t border-white/10 pt-2 mt-1">
          <p className="px-3 py-1 text-xs font-semibold text-cyan uppercase tracking-wider">Services</p>
          {servicesDropdownLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-3 py-2 text-sm font-medium text-white/90 hover:text-cyan hover:bg-cyan/10 rounded-lg"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/contact"
          className="mx-3 mt-2 py-2.5 rounded-lg font-semibold text-navy bg-cyan text-center text-sm"
        >
          Get a Quote
        </Link>
      </div>
    </details>
  );
}
