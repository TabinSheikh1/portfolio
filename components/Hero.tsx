"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } },
};

export default function Hero() {
  return (
    <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-[8vw]">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.div variants={item} className="eyebrow mb-5">
          Frontend Developer · Based in Karachi, PK
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display font-medium leading-[0.98] tracking-tight
            text-[clamp(2.6rem,8.5vw,7.2rem)] max-w-[15ch]
            bg-gradient-to-b from-white via-ink to-ink-dim bg-clip-text text-transparent"
        >
          I build interfaces
          <br />
          that feel{" "}
          <em className="italic font-medium bg-gradient-to-r from-gold-soft via-gold to-violet bg-clip-text text-transparent not-italic">
            alive.
          </em>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 text-[clamp(1rem,1.6vw,1.25rem)] text-ink-dim max-w-[46ch] leading-relaxed font-light"
        >
          I&rsquo;m <strong className="text-ink font-medium">Tabin Sheikh</strong> — I design and
          build fast, accessible, motion-rich web experiences. Currently crafting products where
          design and engineering meet.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-4 mt-11">
          <a href="#work" className="btn-primary">
            View my work <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn-ghost">
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="hidden md:flex absolute bottom-10 left-[8vw] items-center gap-2.5
          font-mono text-[0.72rem] text-ink-faint tracking-wider"
      >
      
      </motion.div>
    </section>
  );
}
