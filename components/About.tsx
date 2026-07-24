"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stats = [
  { num: "30+", label: "PROJECTS SHIPPED" },
  { num: "4 yrs", label: "FRONTEND EXPERIENCE" },
  { num: "12", label: "HAPPY CLIENTS" },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 px-6 md:px-[8vw] py-32 md:py-[140px] max-w-[1400px] mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-[640px] mb-16"
      >
        <div className="eyebrow mb-4">( About )</div>
        <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.2rem)] tracking-tight">
          Detail-obsessed, motion-curious.
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8 items-stretch">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="glass p-8 md:p-11 space-y-5"
        >
          <p className="text-ink-dim leading-[1.85] font-light">
            I&rsquo;m a frontend developer who cares about the{" "}
            <strong className="text-ink font-medium">1px gap</strong> as much as the architecture
            underneath it. My work sits at the intersection of clean engineering and considered
            visual design.
          </p>
          <p className="text-ink-dim leading-[1.85] font-light">
            Over the past few years I&rsquo;ve shipped production interfaces with{" "}
            <strong className="text-ink font-medium">React, Next.js and TypeScript</strong>, and
            spent just as much time in Figma making sure those interfaces actually feel good to
            use.
          </p>
          <p className="text-ink-dim leading-[1.85] font-light">
            Outside of client work, I explore{" "}
            <strong className="text-ink font-medium">motion design</strong> — GSAP timelines,
            scroll-driven storytelling, and the small interactions that make a page memorable.
          </p>
        </motion.div>

        <div className="flex flex-col gap-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.1 }}
              className="glass px-7 py-6 flex flex-col gap-1"
            >
              <div className="font-display text-4xl font-medium bg-gradient-to-r from-gold-soft to-violet bg-clip-text text-transparent">
                {s.num}
              </div>
              <div className="font-mono text-[0.82rem] text-ink-faint tracking-wide">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
