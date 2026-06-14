import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#040406",
          deep: "#020203",
        },
        ink: {
          DEFAULT: "#E8E4DC",
          muted: "#9A9590",
          faint: "#5C5854",
        },
        file: {
          DEFAULT: "#101014",
          raised: "#16161C",
          border: "#2A2A32",
        },
        crimson: {
          DEFAULT: "#E11D48",
          dark: "#BE123C",
          glow: "#FF2D55",
        },
        stamp: {
          DEFAULT: "#D97706",
          muted: "#92400E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        crosshatch:
          "repeating-linear-gradient(45deg, rgba(225,29,72,0.04) 0px, rgba(225,29,72,0.04) 1px, transparent 1px, transparent 12px), repeating-linear-gradient(-45deg, rgba(225,29,72,0.04) 0px, rgba(225,29,72,0.04) 1px, transparent 1px, transparent 12px)",
        "scan-lines":
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
      },
      boxShadow: {
        dossier: "0 0 0 1px rgba(255,255,255,0.06), 0 24px 48px -12px rgba(0,0,0,0.8)",
        glow: "0 0 60px -12px rgba(225,29,72,0.35)",
      },
      animation: {
        scan: "scan 8s linear infinite",
        flicker: "flicker 4s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
