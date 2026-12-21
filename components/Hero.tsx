"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mark } from "./Logo";
import Counter from "./Counter";
import { STATS } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="h-[100svh] grid lg:grid-cols-2 bg-navy relative overflow-hidden">
      <div className="flex flex-col justify-center px-4 md:px-12 py-16 lg:py-20 relative z-[3] order-2 lg:order-1">
        {/* <div className="hidden lg:block opacity-30 mb-3">
          <Mark className="w-10 h-10 text-gold" />
        </div> */}

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-white text-[28px] md:text-[36px] lg:text-[48px] font-extrabold leading-[1.1] max-w-xl"
        >
          Engineering Better Communities.{" "}
          <span className="text-gold">Building Lasting Value.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] }}
          className="text-white/70 text-[13px] md:text-[14px] leading-[1.6] max-w-md mt-4"
        >
          Dekunle Homes and Properties designs, builds and manages real estate the
          way engineers do: with precision, transparency and a plan for the next
          fifty years, not just the next sale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
          className="flex flex-wrap gap-3 mt-6"
        >
          <Link
            href="/projects"
            className="bg-gold text-navy font-bold text-[12px] md:text-[13px] px-6 py-2.5 border border-gold hover:bg-transparent hover:text-gold transition-colors"
          >
            Explore Projects
          </Link>
          <Link
            href="/contact"
            className="border border-white/40 text-white font-semibold text-[12px] md:text-[13px] px-6 py-2.5 hover:border-white hover:bg-white/5 transition-colors"
          >
            Partner With Us
          </Link>
        </motion.div>

        {/* <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8 border-t border-white/15 pt-5 max-w-xl"
        > */}
          {/* {STATS.map((s) => (
            <div key={s.label}>
              <b className="block font-display text-[20px] md:text-[22px] text-white font-extrabold">
                <Counter target={s.value} suffix={s.suffix} />
              </b>
              <span className="block text-[10px] text-white/60 mt-1 leading-[1.3]">
                {s.label}
              </span>
            </div>
          ))} */}
        {/* </motion.div> */}
      </div>

      <div className="relative overflow-hidden h-[42vh] lg:h-auto order-1 lg:order-2">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80&auto=format"
          alt="Modern architectural building"
          fill
          priority
          className="object-cover grayscale-[0.15] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/55 via-navy/5 to-transparent" />
        <div className="hidden lg:block absolute right-8 bottom-8 z-[2] opacity-90">
          <svg viewBox="0 0 200 200" fill="none" className="w-24 h-24">
            <circle cx="100" cy="100" r="70" stroke="#C8A24D" strokeWidth="1.5" opacity="0.7" />
            <rect
              x="55"
              y="55"
              width="90"
              height="90"
              transform="rotate(45 100 100)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
