/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        "paper-soft": "rgb(var(--paper-soft) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--ink-soft) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        lavender: "rgb(var(--lavender) / <alpha-value>)",
        terracotta: "rgb(var(--terracotta) / <alpha-value>)",
        teal: "rgb(var(--teal) / <alpha-value>)",
        charcoal: "rgb(var(--charcoal) / <alpha-value>)",
        cream: "rgb(var(--cream) / <alpha-value>)",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "Times New Roman", "serif"],
        sans: ['"DM Sans"', "system-ui", "-apple-system", "sans-serif"],
        hand: ['"Caveat"', "cursive"],
      },
      boxShadow: {
        paper: "0 18px 50px -30px rgb(33 27 36 / 0.35)",
        lift: "0 24px 60px -34px rgb(33 27 36 / 0.45)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
