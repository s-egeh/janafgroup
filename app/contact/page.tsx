"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Check, Loader2 } from "lucide-react";

const DEPARTMENTS = [
  "Precision Logistics",
  "Heavy-Duty Transport",
  "Energy Haulage",
  "Industrial Packaging",
  "General Inquiry",
] as const;

const HAZMAT_TYPES = [
  "Diesel",
  "Petrol",
  "Aviation Fuel",
  "LPG",
  "Special Chemicals",
  "Other",
];

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "233257808855";
const WA_DISPATCH_MSG = "Hello J&A Nexus Dispatch, I need a rig on the road within the next 12 hours. Please advise.";
const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(WA_DISPATCH_MSG)}`;

// —— Hero: Split screen (navy left, map right) ——
function ContactHero() {
  return (
    <section className="grid md:grid-cols-2 min-h-[70vh] md:min-h-[85vh]">
      <div className="bg-navy flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16 md:py-24 order-2 md:order-1">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-cyan tracking-tight"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Initiate Dispatch.
        </motion.h1>
        <motion.p
          className="mt-6 text-lg md:text-xl text-white/90 max-w-xl leading-relaxed"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Direct lines to our operational command. Whether you need an emergency flatbed, hazardous material haulage, or full-scale supply chain logistics, our team is standing by.
        </motion.p>
      </div>
      <div className="relative h-[320px] md:h-auto min-h-[320px] order-1 md:order-2 bg-[#1d2753] overflow-hidden">
        <iframe
          title="J&A Nexus HQ - Tema Community 25, Golf Junction"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-0.03%2C5.65%2C0.01%2C5.69&layer=mapnik&marker=5.6698%2C-0.0167"
          className="absolute inset-0 w-full h-full border-0 grayscale-[80%] contrast-125 brightness-[0.65]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-navy/70 pointer-events-none" />
      </div>
    </section>
  );
}

// —— Direct Contact Grid: 3 glassmorphic cards with hover glow ——
const contactCards = [
  {
    icon: MapPin,
    title: "The Headquarters",
    line1: "Tema Community 25, Golf Junction",
    line2: "Greater Accra Region, Ghana",
  },
  {
    icon: Phone,
    title: "Command Comms",
    line1: "+233 25 780 8855",
    line2: "Available 24/7 for urgent dispatch.",
  },
  {
    icon: Mail,
    title: "Digital Pipeline",
    line1: "contact@jandnexus.com",
    line2: "Quotes and general inquiries.",
  },
];

function ContactGrid() {
  return (
    <section className="py-16 md:py-24 bg-[#0a0e1a] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(0,160,227,0.08),transparent)]" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {contactCards.map((card, i) => (
            <ContactCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  card,
  index,
}: {
  card: (typeof contactCards)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = card.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl p-6 md:p-8 backdrop-blur-xl bg-white/5 border-2 transition-colors duration-300"
      style={{
        borderColor: hovered ? "rgba(0, 160, 227, 0.6)" : "rgba(255,255,255,0.08)",
        boxShadow: hovered ? "0 0 40px rgba(0, 160, 227, 0.15)" : "none",
      }}
    >
      <motion.div
        className="w-14 h-14 rounded-xl bg-cyan/20 flex items-center justify-center text-cyan mb-5"
        animate={{
          rotate: hovered ? [0, -8, 8, 0] : 0,
          scale: hovered ? 1.05 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <Icon className="w-7 h-7" strokeWidth={2} />
      </motion.div>
      <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
      <p className="text-white/90 text-sm md:text-base leading-relaxed">
        {card.line1}
        <br />
        {card.line2}
      </p>
    </motion.article>
  );
}

// —— Floating label input ——
function FloatingField({
  id,
  name,
  type = "text",
  label,
  required,
  value,
  onChange,
  onBlur,
  select,
  options,
  textarea,
  rows = 2,
  error,
}: {
  id: string;
  name: string;
  type?: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  select?: boolean;
  options?: readonly string[] | { value: string; label: string }[];
  textarea?: boolean;
  rows?: number;
  error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const floating = value.length > 0 || focused;

  if (select && options) {
    return (
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => { setFocused(false); onBlur?.(); }}
          className="w-full px-3 pt-6 pb-3 border rounded-xl bg-navy/60 border-white/20 text-white placeholder-white/40 focus:ring-2 focus:ring-cyan focus:border-cyan appearance-none transition-all"
        >
          <option value="" className="bg-navy text-white">
            {" "}
          </option>
          {options.map((opt) => {
            const val = typeof opt === "string" ? opt : opt.value;
            const lab = typeof opt === "string" ? opt : opt.label;
            return (
              <option key={val} value={val} className="bg-navy text-white">
                {lab}
              </option>
            );
          })}
        </select>
        <label
          htmlFor={id}
          className={`absolute left-3 transition-all duration-200 pointer-events-none text-white/60 ${
            floating ? "top-2 text-xs font-medium text-cyan" : "top-4 text-base"
          }`}
        >
          {label} {required && "*"}
        </label>
        {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
      </div>
    );
  }

  if (textarea) {
    return (
      <div className="relative">
        <textarea
          id={id}
          name={name}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => { setFocused(false); onBlur?.(); }}
          rows={rows}
          className="w-full px-3 pt-6 pb-3 border rounded-xl bg-navy/60 border-white/20 text-white placeholder-white/40 focus:ring-2 focus:ring-cyan focus:border-cyan resize-none transition-all"
          placeholder=" "
        />
        <label
          htmlFor={id}
          className={`absolute left-3 transition-all duration-200 pointer-events-none text-white/60 ${
            floating ? "top-2 text-xs font-medium text-cyan" : "top-4 text-base"
          }`}
        >
          {label} {required && "*"}
        </label>
        {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
      </div>
    );
  }

  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => { setFocused(false); onBlur?.(); }}
        className="w-full px-3 pt-6 pb-3 border rounded-xl bg-navy/60 border-white/20 text-white placeholder-white/40 focus:ring-2 focus:ring-cyan focus:border-cyan transition-all"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={`absolute left-3 transition-all duration-200 pointer-events-none text-white/60 ${
          floating ? "top-2 text-xs font-medium text-cyan" : "top-4 text-base"
        }`}
      >
        {label} {required && "*"}
      </label>
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
}

// —— Dispatch form ——
type FormStatus = "idle" | "sending" | "success" | "error";

function DispatchForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [department, setDepartment] = useState("");
  const [company, setCompany] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [hazmatType, setHazmatType] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const showHazmat = department === "Energy Haulage";
  const showDimensions = department === "Industrial Packaging";

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!department.trim()) e.department = "Select a department.";
    if (!company.trim()) e.company = "Company name required.";
    if (!contactPerson.trim()) e.contactPerson = "Contact person required.";
    if (!phone.trim()) e.phone = "Phone required.";
    if (!email.trim()) e.email = "Email required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email.";
    if (!origin.trim()) e.origin = "Dispatch origin required.";
    if (!destination.trim()) e.destination = "Destination required.";
    if (showHazmat && !hazmatType.trim()) e.hazmatType = "Select hazmat type.";
    if (showDimensions && !dimensions.trim()) e.dimensions = "Dimensions required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          department,
          company,
          contactPerson,
          phone,
          email,
          origin,
          destination,
          ...(showHazmat && { hazmatType }),
          ...(showDimensions && { dimensions }),
        }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      setDepartment("");
      setCompany("");
      setContactPerson("");
      setPhone("");
      setEmail("");
      setOrigin("");
      setDestination("");
      setHazmatType("");
      setDimensions("");
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="py-16 md:py-24 bg-navy relative">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-white text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Request Fleet & Freight Operations.
        </motion.h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <FloatingField
            id="department"
            name="department"
            label="Select Department"
            required
            value={department}
            onChange={setDepartment}
            select
            options={DEPARTMENTS}
            error={errors.department}
          />

          <AnimatePresence mode="wait">
            {showHazmat && (
              <motion.div
                key="hazmat"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <FloatingField
                  id="hazmatType"
                  name="hazmatType"
                  label="Hazmat Type"
                  required
                  value={hazmatType}
                  onChange={setHazmatType}
                  select
                  options={HAZMAT_TYPES}
                  error={errors.hazmatType}
                />
              </motion.div>
            )}
            {showDimensions && (
              <motion.div
                key="dimensions"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <FloatingField
                  id="dimensions"
                  name="dimensions"
                  label="Dimensions (L × W × H or description)"
                  required
                  value={dimensions}
                  onChange={setDimensions}
                  error={errors.dimensions}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <FloatingField
            id="company"
            name="company"
            label="Company Name"
            required
            value={company}
            onChange={setCompany}
            error={errors.company}
          />
          <FloatingField
            id="contactPerson"
            name="contactPerson"
            label="Contact Person"
            required
            value={contactPerson}
            onChange={setContactPerson}
            error={errors.contactPerson}
          />
          <FloatingField
            id="phone"
            name="phone"
            type="tel"
            label="Phone Number"
            required
            value={phone}
            onChange={setPhone}
            error={errors.phone}
          />
          <FloatingField
            id="email"
            name="email"
            type="email"
            label="Email"
            required
            value={email}
            onChange={setEmail}
            error={errors.email}
          />
          <FloatingField
            id="origin"
            name="origin"
            label="Dispatch Origin"
            required
            value={origin}
            onChange={setOrigin}
            error={errors.origin}
          />
          <FloatingField
            id="destination"
            name="destination"
            label="Destination"
            required
            value={destination}
            onChange={setDestination}
            error={errors.destination}
          />

          {status === "success" && (
            <p className="text-cyan text-sm font-medium">
              Request transmitted. Our command center will respond shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm">
              Transmission failed. Please try again or contact us directly.
            </p>
          )}

          <motion.button
            type="submit"
            disabled={status === "sending"}
            className="w-full py-4 px-6 rounded-xl font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-80 transition-all flex items-center justify-center gap-2 min-h-[52px]"
            whileTap={status === "sending" ? {} : { scale: 0.98 }}
          >
            {status === "sending" && (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block text-navy"
              >
                <Loader2 className="w-5 h-5" aria-hidden />
              </motion.span>
            )}
            {status === "success" && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <Check className="w-5 h-5" aria-hidden />
              </motion.span>
            )}
            <span>
              {status === "sending"
                ? "Transmitting…"
                : status === "success"
                  ? "Request transmitted"
                  : "Transmit Request"}
            </span>
          </motion.button>
        </form>
      </div>
    </section>
  );
}

// —— WhatsApp Quick Route Banner ——
function WhatsAppBanner() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-navy via-navy to-[#1a3d2e] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(37,211,102,0.12)_100%)]" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lg md:text-xl text-white/95 font-medium mb-8">
          Need a rig on the road within the next 12 hours? Bypass the form and chat directly with our dispatch commanders.
        </p>
        <motion.a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with J&A Nexus Dispatch on WhatsApp"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white shadow-lg"
          style={{
            background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
            boxShadow: "0 4px 24px rgba(37, 211, 102, 0.4)",
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              className="w-7 h-7"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </motion.span>
          Chat with Dispatch
        </motion.a>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <ContactHero />
      <ContactGrid />
      <DispatchForm />
      <WhatsAppBanner />
    </div>
  );
}
