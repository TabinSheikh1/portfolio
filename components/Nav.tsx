"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1.5
          pl-6 pr-2.5 py-2.5 rounded-full border border-white/[0.14]
          bg-[#14122a]/55 backdrop-blur-xl backdrop-saturate-150
          w-[calc(100%-32px)] max-w-fit md:w-auto justify-between md:justify-start"
      >
        <span className="font-display text-lg font-medium text-gold-soft mr-3.5 whitespace-nowrap">
          Tabin Sheikh
        </span>

        <ul className="hidden md:flex gap-0.5">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block px-4 py-2.5 text-sm font-medium text-ink-dim rounded-full
                  transition-colors duration-300 hover:text-ink hover:bg-white/[0.06]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden md:inline-block ml-1.5 btn-primary !px-4.5 !py-2.5 !text-[0.82rem]">
          Let&rsquo;s talk
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-ink"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[99] w-[calc(100%-32px)]
              glass p-4 flex flex-col gap-1 md:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-medium text-ink-dim rounded-lg hover:text-ink hover:bg-white/[0.06]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary justify-center mt-2"
            >
              Let&rsquo;s talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
