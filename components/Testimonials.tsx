"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Thandiwe M.",
    location: "Johannesburg",
    initials: "TM",
    text: "Ordered an iPhone 13 Pro on WhatsApp and it arrived two days later, exactly as described. Battery health was even better than promised.",
  },
  {
    name: "Sipho N.",
    location: "Durban",
    initials: "SN",
    text: "Was nervous buying a phone online, but the team answered every question and the iPhone 12 I received looked brand new. Will buy again.",
  },
  {
    name: "Annelize K.",
    location: "Cape Town",
    initials: "AK",
    text: "Best price I found anywhere for an iPhone 15. Delivery was tracked the whole way and support responded within minutes on WhatsApp.",
  },
  {
    name: "Karabo L.",
    location: "Polokwane",
    initials: "KL",
    text: "Bought my daughter an iPhone 11 for her birthday. Smooth process from order to delivery, and it came with a proper warranty.",
  },
  {
    name: "Farah I.",
    location: "Pretoria",
    initials: "FI",
    text: "The iPhone 16 Pro arrived sealed and quality tested. Genuinely felt like buying from a proper Apple retailer, not a reseller.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  function go(dir: 1 | -1) {
    setIndex((i) => (i + dir + reviews.length) % reviews.length);
  }

  return (
    <div className="relative mx-auto max-w-2xl">
      <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-line/70 bg-white p-8 md:p-10 shadow-soft">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-1 text-ink">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current">
                  <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
                </svg>
              ))}
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-charcoal md:text-base">
              “{review.text}”
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
                {review.initials}
              </div>
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  {review.name}
                  <span className="inline-flex items-center gap-1 rounded-full bg-haze px-2 py-0.5 text-[10px] font-medium text-graphite">
                    <svg viewBox="0 0 20 20" className="h-3 w-3 fill-current">
                      <path d="M10 1.7l2.1 1.5 2.6-.2 1 2.4 2.3 1.2-.5 2.5 1.2 2.3-1.9 1.7.2 2.6-2.5.7-1.5 2.1H10l-1.5 2.1-2.5-.7.2-2.6-1.9-1.7 1.2-2.3-.5-2.5 2.3-1.2 1-2.4 2.6.2z" />
                    </svg>
                    Verified Buyer
                  </span>
                </p>
                <p className="text-xs text-steel">{review.location}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          aria-label="Previous review"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink"
        >
          ‹
        </button>
        <div className="flex items-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to review ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-ink" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next review"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink"
        >
          ›
        </button>
      </div>
    </div>
  );
}
