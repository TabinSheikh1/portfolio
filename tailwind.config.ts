import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0d0c1d",
        bg2: "#14122a",
        gold: "#d4af6a",
        "gold-soft": "#e8c893",
        violet: "#9b8cff",
        "violet-dim": "#6f63b8",
        ink: "#f2f0fa",
        "ink-dim": "#a9a6c4",
        "ink-faint": "#6f6c8a",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        xl2: "20px",
      },
    },
  },
  plugins: [],
};
export default config;
