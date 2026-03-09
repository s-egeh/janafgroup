"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Truck, Shield, Package } from "lucide-react";

type FormType = "logistics" | "transportation" | "energy" | "packaging";

function useServiceForm(formType: FormType) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(body: Record<string, string>) {
    setStatus("sending");
    try {
      const res = await fetch("/api/service-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType, ...body }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error?.message || "Failed");
      }
      setStatus("success");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }
  return { status, submit };
}

export function LogisticsInquiryForm() {
  const { status, submit } = useServiceForm("logistics");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await submit({ name, email, message: message || "Logistics inquiry", company });
    if (ok) {
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="log-name" className="block text-sm font-medium text-white/90 mb-1">Name *</label>
        <input id="log-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="log-email" className="block text-sm font-medium text-white/90 mb-1">Email *</label>
        <input id="log-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="log-company" className="block text-sm font-medium text-white/90 mb-1">Company</label>
        <input id="log-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Company name" />
      </div>
      <div>
        <label htmlFor="log-msg" className="block text-sm font-medium text-white/90 mb-1">Message *</label>
        <textarea id="log-msg" required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Tell us about your logistics needs..." />
      </div>
      {status === "success" && <p className="text-cyan text-sm">Thank you. We&apos;ll be in touch shortly.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button type="submit" disabled={status === "sending"} className="w-full py-3 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70" whileTap={{ scale: 0.98 }}>{status === "sending" ? "Sending…" : "Submit inquiry"}</motion.button>
    </form>
  );
}

export function RequestTruckForm() {
  const { status, submit } = useServiceForm("transportation");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [payloadWeight, setPayloadWeight] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await submit({ name, email, message: message || "Request a truck", payloadWeight, dimensions });
    if (ok) {
      setName(""); setEmail(""); setPayloadWeight(""); setDimensions(""); setMessage("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="truck-name" className="block text-sm font-medium text-white/90 mb-1">Name *</label>
        <input id="truck-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="truck-email" className="block text-sm font-medium text-white/90 mb-1">Email *</label>
        <input id="truck-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="truck-weight" className="block text-sm font-medium text-white/90 mb-1">Payload weight *</label>
        <input id="truck-weight" type="text" required value={payloadWeight} onChange={(e) => setPayloadWeight(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="e.g. 20 tonnes" />
      </div>
      <div>
        <label htmlFor="truck-dims" className="block text-sm font-medium text-white/90 mb-1">Dimensions</label>
        <input id="truck-dims" type="text" value={dimensions} onChange={(e) => setDimensions(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="e.g. 40ft container, 12m x 2.4m" />
      </div>
      <div>
        <label htmlFor="truck-msg" className="block text-sm font-medium text-white/90 mb-1">Additional details</label>
        <textarea id="truck-msg" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Pickup/drop-off, timeline..." />
      </div>
      {status === "success" && <p className="text-cyan text-sm">Request received. Our dispatch team will contact you.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button type="submit" disabled={status === "sending"} className="w-full py-3 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70" whileTap={{ scale: 0.98 }}>{status === "sending" ? "Sending…" : "Request a Truck"}</motion.button>
    </form>
  );
}

/** Dark-mode "Request a Truck" form: Origin, Destination, Cargo Type, Payload Weight, Date Required. Button "Deploy a Rig" with truck icon that drives off on click. */
export function DeployRigForm() {
  const { status, submit } = useServiceForm("transportation");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [originLocation, setOriginLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [cargoType, setCargoType] = useState("");
  const [payloadWeight, setPayloadWeight] = useState("");
  const [dateRequired, setDateRequired] = useState("");
  const [truckGone, setTruckGone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTruckGone(true);
    const message = `Deploy a Rig: ${originLocation || "—"} → ${destination || "—"}, ${cargoType || "—"}, ${payloadWeight || "—"}, ${dateRequired || "—"}`;
    const ok = await submit({
      name,
      email,
      message,
      originLocation,
      destination,
      cargoType,
      payloadWeight,
      dateRequired,
    });
    if (ok) {
      setName(""); setEmail(""); setOriginLocation(""); setDestination(""); setCargoType(""); setPayloadWeight(""); setDateRequired("");
    }
    setTruckGone(false);
  }

  const inputClass = "w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="dr-name" className="block text-sm font-medium text-white/90 mb-1">Name *</label>
        <input id="dr-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="dr-email" className="block text-sm font-medium text-white/90 mb-1">Email *</label>
        <input id="dr-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="dr-origin" className="block text-sm font-medium text-white/90 mb-1">Origin Location *</label>
        <input id="dr-origin" type="text" required value={originLocation} onChange={(e) => setOriginLocation(e.target.value)} className={inputClass} placeholder="Pickup address or city" />
      </div>
      <div>
        <label htmlFor="dr-dest" className="block text-sm font-medium text-white/90 mb-1">Destination *</label>
        <input id="dr-dest" type="text" required value={destination} onChange={(e) => setDestination(e.target.value)} className={inputClass} placeholder="Delivery address or city" />
      </div>
      <div>
        <label htmlFor="dr-cargo" className="block text-sm font-medium text-white/90 mb-1">Cargo Type *</label>
        <input id="dr-cargo" type="text" required value={cargoType} onChange={(e) => setCargoType(e.target.value)} className={inputClass} placeholder="e.g. containers, machinery, bulk" />
      </div>
      <div>
        <label htmlFor="dr-weight" className="block text-sm font-medium text-white/90 mb-1">Payload Weight (Tons / KG) *</label>
        <input id="dr-weight" type="text" required value={payloadWeight} onChange={(e) => setPayloadWeight(e.target.value)} className={inputClass} placeholder="e.g. 20 tonnes" />
      </div>
      <div>
        <label htmlFor="dr-date" className="block text-sm font-medium text-white/90 mb-1">Date Required *</label>
        <input id="dr-date" type="text" required value={dateRequired} onChange={(e) => setDateRequired(e.target.value)} className={inputClass} placeholder="e.g. 15 Jan 2025 or ASAP" />
      </div>
      {status === "success" && <p className="text-cyan text-sm">Rig requested. Dispatch will confirm shortly.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button
        type="submit"
        disabled={status === "sending"}
        className="relative w-full py-3.5 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70 overflow-hidden"
        whileTap={{ scale: 0.98 }}
      >
        <motion.span
          className="inline-flex items-center justify-center gap-2"
          animate={truckGone ? { x: "120%" } : { x: 0 }}
          transition={{ duration: 0.5, ease: "easeIn" }}
        >
          <Truck className="w-5 h-5 flex-shrink-0" />
          {status === "sending" ? "Deploying…" : "Deploy a Rig"}
        </motion.span>
      </motion.button>
    </form>
  );
}

export function EnergyTransportForm() {
  const { status, submit } = useServiceForm("energy");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [volume, setVolume] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await submit({ name, email, message: message || "Energy transport inquiry", volume, materialType });
    if (ok) {
      setName(""); setEmail(""); setVolume(""); setMaterialType(""); setMessage("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="energy-name" className="block text-sm font-medium text-white/90 mb-1">Name *</label>
        <input id="energy-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="energy-email" className="block text-sm font-medium text-white/90 mb-1">Email *</label>
        <input id="energy-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="energy-volume" className="block text-sm font-medium text-white/90 mb-1">Volume</label>
        <input id="energy-volume" type="text" value={volume} onChange={(e) => setVolume(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="e.g. 20,000 L" />
      </div>
      <div>
        <label htmlFor="energy-material" className="block text-sm font-medium text-white/90 mb-1">Material type</label>
        <input id="energy-material" type="text" value={materialType} onChange={(e) => setMaterialType(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="e.g. fuel, LPG, chemicals" />
      </div>
      <div>
        <label htmlFor="energy-msg" className="block text-sm font-medium text-white/90 mb-1">Message *</label>
        <textarea id="energy-msg" required rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Route, frequency, safety requirements..." />
      </div>
      {status === "success" && <p className="text-cyan text-sm">Inquiry received. We&apos;ll respond shortly.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button type="submit" disabled={status === "sending"} className="w-full py-3 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70" whileTap={{ scale: 0.98 }}>{status === "sending" ? "Sending…" : "Submit Energy Transport Inquiry"}</motion.button>
    </form>
  );
}

const MATERIAL_OPTIONS = ["Diesel", "Petrol", "Aviation Fuel", "LPG", "Special Chemicals"];

/** High-contrast Energy Tanker form: Material Type dropdown, Volume, Origin, Destination, Required Dispatch Date. Button "Request Tanker Deployment" with shield icon. */
export function EnergyTankerInquiryForm() {
  const { status, submit } = useServiceForm("energy");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [volume, setVolume] = useState("");
  const [originPoint, setOriginPoint] = useState("");
  const [destinationPoint, setDestinationPoint] = useState("");
  const [requiredDispatchDate, setRequiredDispatchDate] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = `Tanker deployment: ${materialType || "—"} | ${volume || "—"} | ${originPoint || "—"} → ${destinationPoint || "—"} | ${requiredDispatchDate || "—"}`;
    const ok = await submit({
      name,
      email,
      message,
      materialType,
      volume,
      originPoint,
      destinationPoint,
      requiredDispatchDate,
    });
    if (ok) {
      setName(""); setEmail(""); setMaterialType(""); setVolume(""); setOriginPoint(""); setDestinationPoint(""); setRequiredDispatchDate("");
    }
  }

  const inputClass = "w-full px-3 py-2.5 rounded-lg border-2 border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="et-name" className="block text-sm font-semibold text-white mb-1">Name *</label>
        <input id="et-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="et-email" className="block text-sm font-semibold text-white mb-1">Email *</label>
        <input id="et-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="et-material" className="block text-sm font-semibold text-white mb-1">Material Type *</label>
        <select id="et-material" required value={materialType} onChange={(e) => setMaterialType(e.target.value)} className={inputClass}>
          <option value="">Select material</option>
          {MATERIAL_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="et-volume" className="block text-sm font-semibold text-white mb-1">Volume (Liters / Gallons) *</label>
        <input id="et-volume" type="text" required value={volume} onChange={(e) => setVolume(e.target.value)} className={inputClass} placeholder="e.g. 20,000 L or 5,000 gal" />
      </div>
      <div>
        <label htmlFor="et-origin" className="block text-sm font-semibold text-white mb-1">Origin Point *</label>
        <input id="et-origin" type="text" required value={originPoint} onChange={(e) => setOriginPoint(e.target.value)} className={inputClass} placeholder="Loading location" />
      </div>
      <div>
        <label htmlFor="et-dest" className="block text-sm font-semibold text-white mb-1">Destination Point *</label>
        <input id="et-dest" type="text" required value={destinationPoint} onChange={(e) => setDestinationPoint(e.target.value)} className={inputClass} placeholder="Delivery location" />
      </div>
      <div>
        <label htmlFor="et-date" className="block text-sm font-semibold text-white mb-1">Required Dispatch Date *</label>
        <input id="et-date" type="text" required value={requiredDispatchDate} onChange={(e) => setRequiredDispatchDate(e.target.value)} className={inputClass} placeholder="e.g. 20 Jan 2025 or ASAP" />
      </div>
      {status === "success" && <p className="text-cyan text-sm font-medium">Request received. Our team will confirm tanker availability.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-3.5 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70 inline-flex items-center justify-center gap-2"
        whileTap={{ scale: 0.98 }}
      >
        <Shield className="w-5 h-5 flex-shrink-0" />
        {status === "sending" ? "Submitting…" : "Request Tanker Deployment"}
      </motion.button>
    </form>
  );
}

export function PackagingQuoteForm() {
  const { status, submit } = useServiceForm("packaging");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cargoDescription, setCargoDescription] = useState("");
  const [specs, setSpecs] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await submit({ name, email, message: message || "Packaging quote request", cargoDescription, specs });
    if (ok) {
      setName(""); setEmail(""); setCargoDescription(""); setSpecs(""); setMessage("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="pkg-name" className="block text-sm font-medium text-white/90 mb-1">Name *</label>
        <input id="pkg-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="pkg-email" className="block text-sm font-medium text-white/90 mb-1">Email *</label>
        <input id="pkg-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="pkg-cargo" className="block text-sm font-medium text-white/90 mb-1">Cargo / equipment description *</label>
        <input id="pkg-cargo" type="text" required value={cargoDescription} onChange={(e) => setCargoDescription(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="e.g. machinery, electronics, palletized goods" />
      </div>
      <div>
        <label htmlFor="pkg-specs" className="block text-sm font-medium text-white/90 mb-1">Dimensions / specs</label>
        <input id="pkg-specs" type="text" value={specs} onChange={(e) => setSpecs(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Size, weight, export destination..." />
      </div>
      <div>
        <label htmlFor="pkg-msg" className="block text-sm font-medium text-white/90 mb-1">Additional details</label>
        <textarea id="pkg-msg" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan" placeholder="Timeline, quantity, special requirements..." />
      </div>
      {status === "success" && <p className="text-cyan text-sm">Quote request received. We&apos;ll get back to you soon.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button type="submit" disabled={status === "sending"} className="w-full py-3 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70" whileTap={{ scale: 0.98 }}>{status === "sending" ? "Sending…" : "Get a Packaging Quote"}</motion.button>
    </form>
  );
}

const FRAGILITY_OPTIONS = ["Low", "Medium", "High", "Critical / Sensitive"];

/** Custom Packaging Inquiry: Cargo Description, Dimensions (L×W×H), Estimated Weight, Fragility Level, On-site packaging checkbox. Button "Request Custom Crating" with crate icon. */
export function CustomCratingForm() {
  const { status, submit } = useServiceForm("packaging");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cargoDescription, setCargoDescription] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [estimatedWeight, setEstimatedWeight] = useState("");
  const [fragilityLevel, setFragilityLevel] = useState("");
  const [onSitePackaging, setOnSitePackaging] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = `Custom crating: ${cargoDescription || "—"} | ${dimensions || "—"} | ${estimatedWeight || "—"} | ${fragilityLevel || "—"} | On-site: ${onSitePackaging ? "Yes" : "No"}`;
    const ok = await submit({
      name,
      email,
      message,
      cargoDescription,
      dimensions,
      estimatedWeight,
      fragilityLevel,
      onSitePackaging: onSitePackaging ? "Yes" : "No",
    });
    if (ok) {
      setName(""); setEmail(""); setCargoDescription(""); setDimensions(""); setEstimatedWeight(""); setFragilityLevel(""); setOnSitePackaging(false);
    }
  }

  const inputClass = "w-full px-3 py-2.5 rounded-lg border-2 border-white/20 bg-white/5 text-white placeholder-white/40 focus:border-cyan focus:ring-1 focus:ring-cyan";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="cc-name" className="block text-sm font-semibold text-white mb-1">Name *</label>
        <input id="cc-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="cc-email" className="block text-sm font-semibold text-white mb-1">Email *</label>
        <input id="cc-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@company.com" />
      </div>
      <div>
        <label htmlFor="cc-cargo" className="block text-sm font-semibold text-white mb-1">Cargo Description *</label>
        <input id="cc-cargo" type="text" required value={cargoDescription} onChange={(e) => setCargoDescription(e.target.value)} className={inputClass} placeholder="e.g. CNC machinery, generator, electronics" />
      </div>
      <div>
        <label htmlFor="cc-dims" className="block text-sm font-semibold text-white mb-1">Dimensions (L × W × H) *</label>
        <input id="cc-dims" type="text" required value={dimensions} onChange={(e) => setDimensions(e.target.value)} className={inputClass} placeholder="e.g. 2.5m × 1.2m × 1.8m" />
      </div>
      <div>
        <label htmlFor="cc-weight" className="block text-sm font-semibold text-white mb-1">Estimated Weight *</label>
        <input id="cc-weight" type="text" required value={estimatedWeight} onChange={(e) => setEstimatedWeight(e.target.value)} className={inputClass} placeholder="e.g. 1,200 kg" />
      </div>
      <div>
        <label htmlFor="cc-fragility" className="block text-sm font-semibold text-white mb-1">Fragility Level *</label>
        <select id="cc-fragility" required value={fragilityLevel} onChange={(e) => setFragilityLevel(e.target.value)} className={inputClass}>
          <option value="">Select level</option>
          {FRAGILITY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-3">
        <input
          id="cc-onsite"
          type="checkbox"
          checked={onSitePackaging}
          onChange={(e) => setOnSitePackaging(e.target.checked)}
          className="w-4 h-4 rounded border-white/30 bg-white/5 text-cyan focus:ring-cyan"
        />
        <label htmlFor="cc-onsite" className="text-sm font-semibold text-white">Do you need on-site packaging?</label>
      </div>
      {status === "success" && <p className="text-cyan text-sm font-medium">Request received. We&apos;ll send a custom crating quote.</p>}
      {status === "error" && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}
      <motion.button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-3.5 px-4 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan-light disabled:opacity-70 inline-flex items-center justify-center gap-2"
        whileTap={{ scale: 0.98 }}
      >
        <Package className="w-5 h-5 flex-shrink-0" />
        {status === "sending" ? "Submitting…" : "Request Custom Crating"}
      </motion.button>
    </form>
  );
}
