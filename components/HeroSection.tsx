"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[60vh] flex-col items-center justify-center px-6 pt-24 pb-16 md:pt-32 md:pb-24"
    >
      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 h-px w-16 origin-center bg-[#CC0000]/40 md:w-24"
      />

      {/* Brand Name */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-bebas text-7xl tracking-[0.3em] text-black/90 sm:text-8xl md:text-9xl lg:text-[10rem]"
      >
        SCHAULT
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 font-inter text-sm font-light tracking-[0.4em] uppercase text-black/50 md:text-base"
      >
        Crafted for Movement
      </motion.p>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 max-w-md text-center font-inter text-sm leading-relaxed text-black/40 md:text-base"
      >
        We&apos;re launching soon. Be the first to experience it.
      </motion.p>

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-12 h-px w-16 origin-center bg-black/10 md:w-24"
      />
    </section>
  );
}
