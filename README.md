# Tabin Sheikh — Portfolio

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Stack

- **Next.js 14** — App Router, `next/font` for Fraunces / Inter / JetBrains Mono
- **Tailwind CSS** — design tokens (colors, radius) defined in `tailwind.config.ts`
- **Framer Motion** — page entrance animations, scroll reveals (`whileInView`), hover states
- **GSAP** — ambient background blob drift (`components/AuroraBackground.tsx`)
- **lucide-react** — icons

## Structure

```
app/
  layout.tsx      → fonts + global metadata
  page.tsx         → assembles all sections
  globals.css      → Tailwind directives + custom utility classes (.glass, .btn-primary, etc.)
components/
  AuroraBackground.tsx  → animated gradient blobs (GSAP)
  Nav.tsx                → floating glass navbar + mobile menu
  Hero.tsx               → hero section, staggered entrance
  About.tsx               → bio + stats
  Skills.tsx              → grouped skill pills
  Projects.tsx            → project cards w/ cursor-reactive glow
  Contact.tsx             → CTA + social links
  Footer.tsx
```

## Customize

- Replace **name, bio, stats, skills, projects, email, and social links** — all content lives directly in the component files under `components/`.
- Colors/fonts are tokenized in `tailwind.config.ts` — change `gold`, `violet`, `bg` etc. to restyle globally.
- Deploy for free on [Vercel](https://vercel.com/new).
