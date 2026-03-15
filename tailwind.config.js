/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a1628",
          50: "#e8ecf2",
          100: "#c5cdd9",
          200: "#9fafc0",
          300: "#7991a7",
          400: "#5c7a95",
          500: "#3f6383",
          600: "#2d4a6a",
          700: "#1a2744",
          800: "#0f1b30",
          900: "#0a1628",
        },
        orange: {
          DEFAULT: "#ff6b35",
          50: "#fff4ed",
          100: "#ffe5d4",
          200: "#ffc9a8",
          300: "#ffa571",
          400: "#ff8050",
          500: "#ff6b35",
          600: "#e55a25",
          700: "#c44a1a",
          800: "#9c3b15",
          900: "#7d3113",
        },
      },
    },
  },
  plugins: [],
};
