"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "Are the phones brand new?",
    answer:
      "Yes. Every iPhone we sell is brand new and sealed, not refurbished or second-hand. Each unit also goes through a full quality check before dispatch.",
  },
  {
    question: "Do you deliver nationwide?",
    answer:
      "We deliver to all nine provinces across South Africa. Every order is couriered with tracking so you always know where your iPhone is.",
  },
  {
    question: "Is there a warranty?",
    answer:
      "Every iPhone comes with a warranty covering manufacturing defects. Full warranty terms are shared with you at the time of purchase.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "We accept EFT, major debit and credit cards, and secure online payments. Our WhatsApp team can walk you through the options for your order.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Most orders arrive within 1–3 working days in major metros, and 3–5 working days for outlying areas, once payment is confirmed.",
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line/70 rounded-3xl border border-line/70 bg-white">
      {faqItems.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
            >
              <span className="text-[15px] font-medium text-ink">{item.question}</span>
              <span
                className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line text-ink transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-steel md:px-8">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
