import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        energy: "rgb(var(--energy) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 0 32px rgb(48 186 184 / 0.28)",
        panel: "0 24px 70px rgb(0 0 0 / 0.38)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 20% 20%, rgb(48 186 184 / 0.22), transparent 28%), radial-gradient(circle at 80% 0%, rgb(217 70 239 / 0.16), transparent 24%), linear-gradient(135deg, rgb(8 12 18), rgb(15 18 28) 48%, rgb(4 8 15))"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" }
        }
      },
      animation: {
        shimmer: "shimmer 1.7s infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;
