"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    index: "01",
    title: "Nimbus — SaaS Analytics Dashboard",
    desc: "A real-time analytics platform with animated data visualizations, dark-mode-first UI, and sub-second chart updates for enterprise teams.",
    tags: ["React", "TypeScript", "GSAP", "D3.js"],
  },
  {
    index: "02",
    title: "Lumen — Design Agency Site",
    desc: "A scroll-driven marketing site with orchestrated GSAP timelines, custom cursor interactions, and a case-study system built for editorial storytelling.",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
  },
  {
    index: "03",
    title: "Fable — E-commerce Storefront",
    desc: "A headless commerce storefront with buttery product transitions, optimistic cart updates, and a 98+ Lighthouse performance score.",
    tags: ["React", "Shopify API", "Framer Motion"],
  },
];

function ProjectCard({ project, i }: { project: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.a
      ref={ref}
      href="#"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass relative overflow-hidden grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 md:gap-9
        items-center p-7 md:p-9 group transition-colors duration-300 hover:border-gold/30"
      style={
        {
          "--mx": "50%",
          "--my": "50%",
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx) var(--my), rgba(212,175,106,0.08), transparent 40%)",
        }}
      />

      <div className="hidden md:block font-display italic text-2xl text-ink-faint">
        {project.index}
      </div>

      <div>
        <h3 className="font-display text-2xl font-medium mb-2.5 text-ink">{project.title}</h3>
        <p className="text-ink-dim text-[0.98rem] leading-relaxed font-light max-w-[56ch] mb-4">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="tag-chip">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div
        className="w-12 h-12 md:w-[52px] md:h-[52px] rounded-full border border-white/[0.14] flex items-center
          justify-center shrink-0 transition-all duration-300 group-hover:bg-gold group-hover:border-gold"
      >
        <ArrowUpRight
          size={20}
          className="text-ink transition-colors duration-300 group-hover:text-[#1a1420]"
        />
      </div>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative z-10 px-6 md:px-[8vw] py-32 md:py-[140px] max-w-[1400px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="max-w-[640px] mb-16"
      >
        <div className="eyebrow mb-4">( Selected Work )</div>
        <h2 className="font-display font-medium text-[clamp(2.2rem,4vw,3.2rem)] tracking-tight">
          A few things I&rsquo;ve built.
        </h2>
        <p className="mt-4 text-ink-dim leading-relaxed font-light">
          A mix of client projects and personal experiments — each one an exercise in getting the
          details right.
        </p>
      </motion.div>

      <div className="flex flex-col gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.index} project={p} i={i} />
        ))}
      </div>
    </section>
  );
}
