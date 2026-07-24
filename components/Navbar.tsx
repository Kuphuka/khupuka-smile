"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/prices", label: "Prices" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-line/70 shadow-soft"
          : "bg-white/0 border-b border-transparent"
      }`}
    >
      <nav className="container-shell flex items-center justify-between h-16 md:h-[72px]">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-ink" aria-hidden />
          <span className="text-[15px] md:text-base">Smile Wati iPhone</span>
        </Link>

        <ul className="hidden md:flex items-center gap-9 text-[13.5px] font-medium text-graphite">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="relative py-2 transition-colors hover:text-ink group">
                {link.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link href="/shop" className="btn-primary text-[13.5px] py-2.5 px-5">
            Shop Now
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`h-px w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-line/70"
          >
            <ul className="container-shell flex flex-col py-4 gap-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-[15px] font-medium text-charcoal border-b border-haze last:border-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link href="/shop" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Shop Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
