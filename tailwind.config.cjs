/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#2d5a3d",
        charcoal: "#2d333a",
        beige: "#e0d3c5",
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
};
