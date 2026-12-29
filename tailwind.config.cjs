/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#2d5a3d",
          300: "#78ab8a",
          400: "#4f8d65",
          500: "#3a734f",
          600: "#2d5a3d",
          700: "#234730",
          800: "#1a3524",
          900: "#112418",
        },
        charcoal: {
          DEFAULT: "#2d333a",
          light: "#3c444d",
          dark: "#1c2024",
          950: "#121614",
        },
        beige: {
          DEFAULT: "#e0d3c5",
          50: "#faf7f4",
          100: "#f3ece4",
          200: "#e9dfd3",
          300: "#e0d3c5",
          400: "#cbb8a4",
          500: "#b39c84",
          600: "#947d66",
          700: "#75614e",
        },
      },
      fontFamily: {
        serif: ["Lora", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
