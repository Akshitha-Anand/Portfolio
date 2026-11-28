import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        obsidian: {
          950: "#080B12",
          900: "#0F172A",
          850: "#14213D",
          800: "#111827",
          700: "#1E293B",
        },
        electric: {
          200: "#D6E7FF",
          300: "#7dd3fc",
          400: "#63B3FF",
          500: "#00d2ff",
          600: "#2563EB",
          700: "#1d4ed8",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        obsidian: "0 12px 32px -12px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.04)",
        "electric-glow": "0 0 24px rgba(0, 210, 255, 0.25)",
        "electric-lg": "0 0 40px -8px rgba(37, 99, 235, 0.45)",
      },
      backgroundImage: {
        "obsidian-radial":
          "radial-gradient(circle at 15% 10%, rgba(37, 99, 235, 0.14), transparent 38%), radial-gradient(circle at 85% 20%, rgba(0, 210, 255, 0.1), transparent 36%)",
        "electric-gradient": "linear-gradient(135deg, #2563eb 0%, #00d2ff 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
