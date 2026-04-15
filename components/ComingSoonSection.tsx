"use client";

import { motion } from "framer-motion";

export default function ComingSoonSection() {
  return (
    <section
      id="coming-soon"
      className="flex flex-col items-center px-6 py-16 md:py-20"
    >
      {/* Coming Soon badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 border border-[#CC0000]/20 px-6 py-2"
      >
        <span className="font-bebas text-sm tracking-[0.3em] text-[#CC0000]">
          COMING SOON
        </span>
      </motion.div>

      {/* Launch Hint */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="font-inter text-sm text-black/40 tracking-wide"
      >
        Launching Spring 2026
      </motion.p>

      {/* Decorative dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="mt-8 flex items-center gap-2"
      >
        <span className="h-1 w-1 rounded-full bg-[#CC0000]/30 animate-pulse-subtle" />
        <span className="h-1 w-8 rounded-full bg-[#CC0000]/20" />
        <span className="h-1 w-1 rounded-full bg-[#CC0000]/30 animate-pulse-subtle" />
      </motion.div>
    </section>
  );
}
