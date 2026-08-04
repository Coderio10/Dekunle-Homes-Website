"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS } from "@/lib/data";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 border-b ${
          solid
            ? "bg-navy/97 backdrop-blur py-3.5 border-white/15"
            : "bg-transparent py-5 border-transparent"
        }`}
      >
        <div className="max-w-container mx-auto px-5 md:px-8 flex items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>

          <nav className="hidden lg:flex gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 text-[14.5px] font-medium hover:text-white transition-colors relative group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-2 bg-gold text-navy font-bold text-[13.5px] px-6 py-2.5 border border-gold hover:bg-transparent hover:text-white transition-colors"
          >
            Partner With Us
          </Link>

          <button
            aria-label="Open menu"
            className="lg:hidden text-white"
            onClick={() => setOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
            className="fixed inset-0 z-[1200] bg-navy flex flex-col justify-center gap-7 px-10"
          >
            <button
              aria-label="Close menu"
              className="absolute top-7 right-7 text-white"
              onClick={() => setOpen(false)}
            >
              <X size={26} />
            </button>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-white font-display text-3xl font-semibold"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
