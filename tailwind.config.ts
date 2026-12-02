import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "24px",
        chip: "10px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(99, 91, 255, 0.16), 0 24px 80px rgba(0, 0, 0, 0.34)",
      },
      colors: {
        // CloudOpsync design system (shared with app.cloudopsync.com)
        night: { DEFAULT: "#0b0d12", 1: "#13161f", 2: "#1b1f2b", line: "#262b38", muted: "#94a3b8" },
        dawn: "#1b1640",
        mist: { DEFAULT: "#f5f6fb", 2: "#eceef8" },
        line: "#e6eaee",
        subtle: "#f4f6f8",
        sky: { start: "#cfe3f6", end: "#eef5fc" },
        brand: { DEFAULT: "#635bff", hover: "#5149e6", 50: "#efeeff", ink: "#4c42e9", glow: "#a5a0ff" },
        ok: { DEFAULT: "#059669", ink: "#047857", glow: "#34d399" },
        critical: { DEFAULT: "#e11d48", glow: "#fda4af" },
        rose: {
          50: "#13161f",
          100: "#102b45",
          200: "#17466f",
          300: "#3b82f6",
          400: "#60a5fa",
          500: "#635bff",
          600: "#7dbaff",
          700: "#c9c5ff",
          800: "#d7ebff",
          900: "#eef7ff",
        },
        violet: {
          50: "#151322",
          100: "#211d35",
          200: "#332c55",
          300: "#594b8d",
          400: "#7f6bd0",
          500: "#a592ff",
          600: "#b8a5ff",
          700: "#c9bcff",
          800: "#ddd5ff",
          900: "#f1eeff",
        },
        ink: {
          DEFAULT: "#1d1d1d",
          muted: "#4d585f",
          950: "#07080c",
          900: "#0b0d12",
          800: "#0f1219",
        },
        accent: {
          blue: "#8f88ff",
          cyan: "#635bff",
          violet: "#B8A5FF",
          purple: "#B8A5FF",
          emerald: "#635bff",
          amber: "#FFCF72",
          rose: "#FF8A7A",
        },
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at 15% 20%, rgba(99, 91, 255, 0.14), transparent 32%), radial-gradient(circle at 80% 15%, rgba(143, 136, 255, 0.1), transparent 30%), radial-gradient(circle at 65% 75%, rgba(255, 138, 122, 0.08), transparent 34%), linear-gradient(180deg, rgba(11, 13, 18, 0.98), rgba(15, 18, 25, 0.98))",
      },
      keyframes: {
        "border-beam": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(420%)" },
        },
        "border-beam-reverse": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-420%)" },
        },
      },
      animation: {
        "border-beam": "border-beam 4s linear infinite",
        "border-beam-reverse": "border-beam-reverse 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
