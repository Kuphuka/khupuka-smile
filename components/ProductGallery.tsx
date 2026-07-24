"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/types";
import PhoneMockup from "./PhoneMockup";

export default function ProductGallery({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);

  return (
    <div>
      <div className="relative flex h-[420px] items-center justify-center overflow-hidden rounded-3xl border border-line/70 bg-haze/50 md:h-[520px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={color}
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="h-[70%] w-[42%]"
          >
            <PhoneMockup product={product} color={color} className="h-full w-full drop-shadow-2xl" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {product.colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            aria-pressed={color === c}
            aria-label={`View in ${c}`}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              color === c ? "border-ink text-ink" : "border-line text-graphite hover:border-ink"
            }`}
          >
            <span
              className="h-3.5 w-3.5 rounded-full border border-black/10"
              style={{ backgroundColor: colorSwatch(c) }}
            />
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

function colorSwatch(name: string): string {
  const map: Record<string, string> = {
    Black: "#2b2b2d",
    White: "#f2f2f0",
    Silver: "#e9e9ea",
    "Space Gray": "#54534f",
    "Space Black": "#3a3a3c",
    Midnight: "#1c1c26",
    Starlight: "#f1ece1",
    Blue: "#5b7a9d",
    "Pacific Blue": "#2c4356",
    "Sierra Blue": "#a9c2d6",
    "Alpine Green": "#5b6653",
    Green: "#7b8a6f",
    Yellow: "#e8d998",
    Purple: "#8d87a3",
    "Deep Purple": "#4e4a5c",
    Pink: "#e9c7ca",
    Coral: "#e08a6f",
    "(PRODUCT)RED": "#a12b30",
    "Midnight Green": "#3f4a44",
    Graphite: "#48474a",
    "Black Titanium": "#3c3a37",
    "White Titanium": "#e5e1d8",
    "Blue Titanium": "#4f5d6b",
    "Natural Titanium": "#8f897d",
    "Desert Titanium": "#9a8467",
    Teal: "#5f7c78",
    Ultramarine: "#4a5b9e",
  };
  return map[name] ?? "#2b2b2d";
}
