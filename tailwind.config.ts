import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ["var(--font-bebas-neue)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        schault: {
          white: "#FFFFFF",
          red: "#CC0000",
          black: {
            DEFAULT: "rgba(0,0,0,0.9)",
            muted: "rgba(0,0,0,0.6)",
          },
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        "line-expand": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out forwards",
        "fade-up-delay-1": "fade-up 0.8s ease-out 0.15s forwards",
        "fade-up-delay-2": "fade-up 0.8s ease-out 0.3s forwards",
        "fade-up-delay-3": "fade-up 0.8s ease-out 0.45s forwards",
        "fade-up-delay-4": "fade-up 0.8s ease-out 0.6s forwards",
        "fade-in": "fade-in 1s ease-out forwards",
        "fade-in-delay": "fade-in 1s ease-out 0.5s forwards",
        "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
        "line-expand": "line-expand 1s ease-out 0.8s forwards",
      },
    },
  },
  plugins: [],
};

export default config;
