"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.6 }}
      className="border-t border-black/5 px-6 py-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-inter text-xs text-black/30">
          &copy; {currentYear} Schault. All rights reserved.
        </p>

        <p className="font-bebas text-sm tracking-[0.4em] text-black/15">
          SCHAULT
        </p>

        <p className="font-inter text-xs text-black/30">Made in India</p>
      </div>
    </motion.footer>
  );
}
