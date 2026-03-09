"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const serviceOptions = [
  "Precision Logistics",
  "Heavy-Duty Transportation",
  "Energy Products Haulage",
  "Industrial Packaging",
  "Other",
];

function FloatingInput({
  id,
  name,
  type = "text",
  label,
  required,
  textarea,
  rows = 1,
  placeholder,
}: {
  id: string;
  name: string;
  type?: string;
  label: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const floating = focused || hasValue;

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={rows}
          placeholder={placeholder}
          className="w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-cyan transition-all peer"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setHasValue(!!e.target.value)}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          className="w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-cyan transition-all peer"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setHasValue(!!e.target.value)}
        />
      )}
      <label
        htmlFor={id}
        className={`absolute left-3 transition-all duration-200 pointer-events-none text-gray-500 ${
          floating
            ? "top-1.5 text-xs font-medium text-cyan"
            : "top-3 text-sm"
        }`}
      >
        {label} {required && "*"}
      </label>
    </div>
  );
}

export function ContactQuoteSection() {
  const [contactStatus, setContactStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [quoteStatus, setQuoteStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setContactStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          service: data.get("service"),
          cargoDetails: data.get("cargoDetails"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setContactStatus("success");
      form.reset();
    } catch {
      setContactStatus("error");
    }
  }

  async function handleQuoteSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setQuoteStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          weight: data.get("weight"),
          pickupLocation: data.get("pickupLocation"),
          dropOffLocation: data.get("dropOffLocation"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setQuoteStatus("success");
      form.reset();
    } catch {
      setQuoteStatus("error");
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy">
            Let&apos;s Talk Routes & Rates.
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Need a fleet by tomorrow? Require specialized packaging? Drop your
            details below and our dispatch team will get right back to you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Forms column */}
          <div className="space-y-10">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-navy mb-6">
                Contact Us
              </h3>
              <form
                key={contactStatus === "success" ? "sent" : "default"}
                onSubmit={handleContactSubmit}
                className="space-y-4"
              >
                <FloatingInput id="contact-name" name="name" label="Name" required />
                <FloatingInput
                  id="contact-email"
                  name="email"
                  type="email"
                  label="Email"
                  required
                />
                <div className="relative">
                  <select
                    id="contact-service"
                    name="service"
                    className="w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan focus:border-cyan appearance-none bg-white"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <label
                    htmlFor="contact-service"
                    className="absolute left-3 top-1.5 text-xs font-medium text-cyan"
                  >
                    Service Required
                  </label>
                </div>
                <FloatingInput
                  id="contact-cargo"
                  name="cargoDetails"
                  label="Cargo Details"
                  textarea
                  rows={2}
                />
                <FloatingInput
                  id="contact-message"
                  name="message"
                  label="Message"
                  required
                  textarea
                  rows={3}
                />
                {contactStatus === "success" && (
                  <p className="text-green-600 text-sm">
                    Message sent. We&apos;ll get back to you soon.
                  </p>
                )}
                {contactStatus === "error" && (
                  <p className="text-red-600 text-sm">
                    Something went wrong. Please try again or email us.
                  </p>
                )}
                <motion.button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-cyan hover:bg-cyan-light disabled:opacity-70 transition-colors relative overflow-hidden"
                  whileTap={contactStatus === "sending" ? {} : { scale: 0.98 }}
                >
                  {contactStatus === "sending" ? (
                    <motion.span
                      className="inline-flex items-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending…
                    </motion.span>
                  ) : (
                    "Send Message"
                  )}
                </motion.button>
              </form>
            </div>

            <div
              id="quote"
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 scroll-mt-24"
            >
              <h3 className="text-xl font-semibold text-navy mb-6">
                Request a Haulage Quote
              </h3>
              <form
                key={quoteStatus === "success" ? "sent" : "default"}
                onSubmit={handleQuoteSubmit}
                className="space-y-4"
              >
                <FloatingInput id="quote-name" name="name" label="Name" required />
                <FloatingInput
                  id="quote-email"
                  name="email"
                  type="email"
                  label="Email"
                  required
                />
                <FloatingInput
                  id="quote-weight"
                  name="weight"
                  label="Weight / Cargo Type"
                  required
                  placeholder="e.g. 20 tonnes, fuel"
                />
                <FloatingInput
                  id="quote-pickup"
                  name="pickupLocation"
                  label="Pickup Location"
                  required
                />
                <FloatingInput
                  id="quote-dropoff"
                  name="dropOffLocation"
                  label="Drop-off Location"
                  required
                />
                <FloatingInput
                  id="quote-message"
                  name="message"
                  label="Additional Details"
                  textarea
                  rows={2}
                />
                {quoteStatus === "success" && (
                  <p className="text-green-600 text-sm">
                    Quote request sent. We&apos;ll respond with a quote soon.
                  </p>
                )}
                {quoteStatus === "error" && (
                  <p className="text-red-600 text-sm">
                    Something went wrong. Please try again or email us.
                  </p>
                )}
                <motion.button
                  type="submit"
                  disabled={quoteStatus === "sending"}
                  className="w-full py-3 px-4 rounded-lg font-semibold text-white bg-navy hover:bg-navy/90 disabled:opacity-70 transition-colors"
                  whileTap={quoteStatus === "sending" ? {} : { scale: 0.98 }}
                >
                  {quoteStatus === "sending" ? (
                    <span className="inline-flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending…
                    </span>
                  ) : (
                    "Get a Quote"
                  )}
                </motion.button>
              </form>
            </div>
          </div>

          {/* Map column */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-[400px] md:h-[500px] bg-gray-100">
              <iframe
                title="JANAF Unified Group - Golf Junction, Community 25, Tema, Ghana"
                src="https://www.google.com/maps/embed?q=Golf+Junction+Community+25+Tema+Ghana&zoom=15&hl=en"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
            <p className="mt-3 text-sm text-gray-600">
              <strong className="text-navy">Golf Junction, Community 25</strong>
              <br />
              Tema, Ghana
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
