import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#05080F",
        surface: "#0D1420",
        "surface-2": "#111827",
        border: "#1A2640",
        "border-subtle": "#0F1A2E",
        accent: "#2563EB",
        "accent-hover": "#1D4ED8",
        "text-primary": "#F1F5F9",
        "text-muted": "#64748B",
        "text-dim": "#334155",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "gradient-hero":
          "radial-gradient(ellipse 80% 50% at 60% -10%, rgba(37,99,235,0.12) 0%, transparent 70%)",
        "gradient-card":
          "linear-gradient(135deg, #0D1420 0%, #111827 100%)",
        "gradient-accent":
          "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "count-up": "countUp 2s ease forwards",
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;
