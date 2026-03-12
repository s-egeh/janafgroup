"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/* Topographic / supply chain pattern */
function PatternBg() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.06]"
      aria-hidden
    >
      <defs>
        <pattern
          id="footer-pattern"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          {/* Nodes */}
          {[0, 1, 2].map((i) =>
            [0, 1, 2].map((j) => (
              <circle
                key={`${i}-${j}`}
                cx={20 + i * 20}
                cy={20 + j * 20}
                r="1"
                fill="#00a0e3"
              />
            ))
          )}
          {/* Connecting lines */}
          <line x1="20" y1="20" x2="40" y2="20" stroke="#00a0e3" strokeWidth="0.5" />
          <line x1="40" y1="20" x2="60" y2="20" stroke="#00a0e3" strokeWidth="0.5" />
          <line x1="20" y1="40" x2="40" y2="40" stroke="#00a0e3" strokeWidth="0.5" />
          <line x1="40" y1="40" x2="60" y2="40" stroke="#00a0e3" strokeWidth="0.5" />
          <line x1="20" y1="20" x2="20" y2="40" stroke="#00a0e3" strokeWidth="0.5" />
          <line x1="40" y1="20" x2="40" y2="40" stroke="#00a0e3" strokeWidth="0.5" />
          <line x1="60" y1="20" x2="60" y2="40" stroke="#00a0e3" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#footer-pattern)" />
    </svg>
  );
}

/* Truck that drives along the transit line */
function TransitLine() {
  return (
    <div className="relative h-[6px] w-full overflow-hidden bg-navy">
      {/* Glowing cyan line (full width) */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #00a0e3 0%, rgba(0,160,227,0.6) 100%)",
          boxShadow: "0 0 16px #00a0e3, 0 0 32px rgba(0,160,227,0.4)",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 z-10"
        initial={{ x: "-5%" }}
        animate={{ x: "105%" }}
        transition={{
          duration: 14,
          repeat: Infinity,
          repeatDelay: 0,
          ease: "linear",
        }}
      >
        <svg
          width="32"
          height="18"
          viewBox="0 0 28 16"
          fill="none"
          className="drop-shadow-[0_0_6px_rgba(0,160,227,0.9)]"
          aria-hidden
        >
          <path
            d="M2 10h4v2H2v-2zm0-4h6v2H2V6zm0-4h8v2H2V2zm8 8h6l2-4h-6v4zm6.5-4l-2 4h2.5c.8 0 1.5-.7 1.5-1.5v-1c0-.8-.7-1.5-1.5-1.5h-1z"
            fill="#00a0e3"
          />
          <circle cx="7" cy="13" r="2" fill="#1d2753" stroke="#00a0e3" strokeWidth="1" />
          <circle cx="21" cy="13" r="2" fill="#1d2753" stroke="#00a0e3" strokeWidth="1" />
        </svg>
      </motion.div>
    </div>
  );
}

/* Link with cyan line sweep on hover */
function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group/link relative inline-block py-1.5 text-white/80 transition-colors hover:text-cyan"
    >
      <span className="relative z-10">{children}</span>
      <span
        className="absolute bottom-0 left-0 h-px w-0 bg-cyan transition-all duration-300 group-hover/link:w-full"
        aria-hidden
      />
    </Link>
  );
}

/* Social icon with magnetic hover */
function MagneticSocial({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 300, damping: 20 };
  const moveX = useSpring(useTransform(x, [-1, 1], [-6, 6]), spring);
  const moveY = useSpring(useTransform(y, [-1, 1], [-6, 6]), spring);

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const relX = (e.clientX - centerX) / (rect.width / 2);
    const relY = (e.clientY - centerY) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, relX)));
    y.set(Math.max(-1, Math.min(1, relY)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-cyan/50 hover:text-cyan"
      style={{ x: moveX, y: moveY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.a>
  );
}

const quickLinks = [
  { href: "/#home", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#why-jandnexus", label: "The J&A Nexus Advantage" },
  { href: "#", label: "Track Shipment" },
];

const capabilityLinks = [
  { href: "/services/logistics", label: "Precision Logistics" },
  { href: "/services/transportation", label: "Heavy-Duty Transportation" },
  { href: "/services/energy-haulage", label: "Energy Haulage" },
  { href: "/services/packaging", label: "Industrial Packaging" },
];

const socialLinks = [
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    href: "https://facebook.com",
    label: "Facebook",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    href: "https://twitter.com",
    label: "Twitter",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribeStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubscribeStatus("error");
        return;
      }
      setSubscribeStatus("success");
      setEmail("");
    } catch {
      setSubscribeStatus("error");
    }
  }

  return (
    <footer className="relative bg-[#1d2753] text-white">
      <PatternBg />

      {/* Transit line with truck */}
      <TransitLine />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-1">
            <Link href="/#home" className="inline-block">
              <Image
                src="/Nexus.png"
                alt="J&A Nexus Limited"
                width={160}
                height={44}
                className="h-10 w-auto object-contain object-left"
              />
            </Link>
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-xs">
              The backbone of West African logistics. From port to destination, we move industry forward without excuses.
            </p>
          </div>

          {/* Column 2: Quick Dispatch */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan mb-4">
              Quick Dispatch
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Capabilities */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan mb-4">
              Core Capabilities
            </h3>
            <ul className="space-y-2">
              {capabilityLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Dispatch Alerts & Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan mb-2">
              Get Route & Fleet Updates.
            </h3>
            <p className="text-sm text-white/75 mb-4">
              Drop your email to get notified on fleet availability, new routes, and Tema port conditions.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 min-w-0 rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/40 focus:border-cyan focus:outline-none focus:ring-1 focus:ring-cyan"
              />
              <motion.button
                type="submit"
                disabled={subscribeStatus === "sending"}
                className="flex-shrink-0 rounded-lg border-2 border-cyan bg-cyan/10 px-4 py-2.5 text-sm font-semibold text-cyan transition-colors hover:bg-cyan hover:text-navy disabled:opacity-70"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {subscribeStatus === "sending" ? "…" : "Subscribe"}
              </motion.button>
            </form>
            {subscribeStatus === "success" && (
              <p className="mt-2 text-xs text-cyan">Thanks. You&apos;re on the list.</p>
            )}
            {subscribeStatus === "error" && (
              <p className="mt-2 text-xs text-red-400">Something went wrong. Try again.</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-cyan/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-white/70">
              © 2024 J&A Nexus Limited. Built for the Long Haul.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <MagneticSocial key={s.label} href={s.href} label={s.label}>
                  {s.icon}
                </MagneticSocial>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
