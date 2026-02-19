/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0,0,0,0.45)",
        glow: "0 0 30px rgba(251, 191, 36, 0.35)"
      },
      animation: {
        pulseGlow: "pulseGlow 1.8s ease-in-out infinite",
        popIn: "popIn 0.45s ease-out"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(251,191,36,0.15)" },
          "50%": { boxShadow: "0 0 24px rgba(251,191,36,0.55)" }
        },
        popIn: {
          "0%": { opacity: "0", transform: "translateY(12px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" }
        }
      }
    }
  },
  plugins: []
};
