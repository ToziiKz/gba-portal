/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          400: "#2aa7ff",
          500: "#005596",
          600: "#022b4a",
        },
      },
      fontFamily: {
        display: "var(--font-display)",
        sans: "var(--font-geist-sans)",
      },
    },
  },
  plugins: [],
};

module.exports = config;
