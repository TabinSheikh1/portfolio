"use client";

import { motion } from "framer-motion";

const groups = [
  {
    label: "Core",
    items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    label: "Motion & Interaction",
    items: ["GSAP", "Framer Motion", "ScrollTrigger", "Three.js"],
  },
  {
    label: "Tooling",
    items: ["Figma", "Git & GitHub", "Vite", "Vercel"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 px-6 md:px-[8vw] py-32 md:py-[140px] max-w-[1400px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="max-w-[640px] mb-14"
      >
        <div className="eyebrow mb-4">( Skills )</div>
        <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.2rem)] tracking-tight">
          The toolkit behind the interface.
        </h2>
        <p className="mt-4 text-ink-dim leading-relaxed font-light">
          Technologies I reach for daily, and the ones I keep in my back pocket for the right
          moment.
        </p>
      </motion.div>

      {groups.map((group, gi) => (
        <div key={group.label} className={gi > 0 ? "mt-9" : ""}>
          <div className="font-mono text-xs text-ink-faint uppercase tracking-wider mb-4">
            {group.label}
          </div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-wrap gap-3.5"
          >
            {group.items.map((skill) => (
              <motion.div key={skill} variants={item} className="skill-pill">
                <span className="w-[7px] h-[7px] rounded-full bg-gold-soft shrink-0" />
                <span className="font-mono text-sm text-ink">{skill}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}
    </section>
  );
}
