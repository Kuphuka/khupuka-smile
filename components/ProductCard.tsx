"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatZAR, whatsappLink, orderMessage } from "@/lib/utils";
import PhoneMockup from "./PhoneMockup";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 8) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      style={{ transformPerspective: 900 }}
      className="group relative flex flex-col rounded-3xl border border-line/70 bg-white p-5 shadow-soft transition-shadow duration-500 hover:shadow-lift"
    >
      <div className="absolute right-5 top-5 z-10 rounded-full bg-haze px-3 py-1 text-[11px] font-semibold tracking-wide text-charcoal">
        {product.badge}
      </div>

      <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
        <div className="mx-auto mb-4 h-52 w-32 md:h-56 md:w-36">
          <PhoneMockup product={product} className="h-full w-full drop-shadow-xl transition-transform duration-500 group-hover:scale-[1.04]" />
        </div>

        <div className="mt-auto">
          <p className="text-[15px] font-semibold text-ink">{product.name}</p>
          <p className="text-sm text-steel">{product.storage}</p>
          <p className="mt-2 text-lg font-semibold text-ink">{formatZAR(product.price)}</p>
        </div>
      </Link>

      <div className="mt-4 flex items-center gap-2">
        <Link
          href={`/product/${product.slug}`}
          className="flex-1 rounded-full border border-line py-2.5 text-center text-[13px] font-medium text-ink transition-colors hover:border-ink"
        >
          View Details
        </Link>
        <a
          href={whatsappLink(orderMessage(`${product.name} ${product.storage}`, product.storage, product.price))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-ink py-2.5 text-center text-[13px] font-medium text-white transition-opacity hover:opacity-85"
        >
          WhatsApp Order
        </a>
      </div>
    </motion.div>
  );
}
