"use client";

import { motion } from "framer-motion";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/wearschault/",
    icon: FaInstagram,
  },
  {
    label: "Twitter",
    href: "https://x.com/wearschault",
    icon: FaXTwitter,
  },
];

export default function SocialLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-4 px-6 py-8"
    >
      <p className="font-inter text-xs uppercase tracking-[0.3em] text-black/30">
        Follow us
      </p>
      <div className="flex items-center gap-3">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="group rounded-full border border-black/10 p-2.5 text-black/50 transition-all duration-300 hover:scale-110 hover:border-[#CC0000] hover:text-[#CC0000]"
          >
            <link.icon
              size={18}
              className="transition-transform duration-300 group-hover:scale-105"
            />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
