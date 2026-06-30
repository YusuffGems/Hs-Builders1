import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef6ee",
          100: "#fdead7",
          200: "#fad2ae",
          300: "#f6b27a",
          400: "#f18944",
          500: "#ec6a20",
          600: "#dd5116",
          700: "#b73d14",
          800: "#923218",
          900: "#762b17",
          950: "#3f1409",
        },
        secondary: {
          50: "#f4f6f8",
          100: "#e3e8ec",
          200: "#cad4dc",
          300: "#a4b5c2",
          400: "#7690a3",
          500: "#577388",
          600: "#475e71",
          700: "#3c4d5d",
          800: "#35424f",
          900: "#1a2229",
          950: "#10151a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        heading: ["var(--font-heading)"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
