"use client";

import { motion } from "framer-motion";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "233257808855";
const PRE_FILLED_MESSAGE = "Hello J&A Nexus Dispatch, I would like to request a quote for...";
const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(PRE_FILLED_MESSAGE)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function WhatsAppFAB() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with J&A Nexus Dispatch on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] flex items-center overflow-hidden rounded-full no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white h-14"
      style={{
        background: "linear-gradient(135deg, #00a0e3 0%, #25D366 100%)",
        boxShadow:
          "0 4px 24px rgba(0,160,227,0.35), 0 0 0 1px rgba(255,255,255,0.15), 0 8px 32px rgba(0,0,0,0.15)",
        backdropFilter: "blur(10px)",
      }}
      initial={{ width: 56 }}
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      variants={{
        hover: {
          width: 200,
          transition: { type: "spring", stiffness: 400, damping: 30 },
        },
      }}
    >
      {/* Radar pulse rings (idle) */}
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-cyan/50 pointer-events-none"
        animate={{
          scale: [1, 1.7, 1.7],
          opacity: [0.6, 0, 0],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          repeatDelay: 0.6,
        }}
        aria-hidden
      />
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-emerald-300/50 pointer-events-none"
        animate={{
          scale: [1, 1.7, 1.7],
          opacity: [0.45, 0, 0],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          repeatDelay: 0.6,
          delay: 1,
        }}
        aria-hidden
      />

      <span className="relative flex h-14 w-14 flex-shrink-0 items-center justify-center text-white">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
      <motion.span
        className="pr-4 text-sm font-semibold text-white whitespace-nowrap overflow-hidden"
        initial={{ opacity: 0, width: 0 }}
        variants={{
          hover: {
            opacity: 1,
            width: 140,
            transition: { delay: 0.06, duration: 0.22 },
          },
        }}
      >
        Chat with Dispatch
      </motion.span>
    </motion.a>
  );
}
