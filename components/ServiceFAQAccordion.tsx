"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type FAQItem = { question: string; answer: string };

export function ServiceFAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <motion.div
            key={i}
            className="rounded-lg overflow-hidden border border-white/10"
            initial={false}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="relative w-full flex items-center justify-between gap-4 py-4 px-5 text-left bg-navy hover:bg-navy/90 transition-colors"
              aria-expanded={isOpen}
            >
              <motion.span
                className="absolute left-0 top-0 bottom-0 rounded-l-lg bg-cyan"
                initial={false}
                animate={{ width: isOpen ? 4 : 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
              <span className="pl-2 text-white font-medium">{item.question}</span>
              <motion.span
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-cyan"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="py-4 px-5 bg-navy/80 border-t border-white/10 text-white/90 text-sm leading-relaxed">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
