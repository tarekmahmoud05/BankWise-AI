/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"IBM Plex Sans Arabic"', "system-ui", "sans-serif"],
      },
      colors: {
        wine: { 950: "#33081a", 900: "#6b1230", 800: "#821a3d", 700: "#9a2b4f", 100: "#efdfe4", 50: "#f8f3f4" },
        gold: { 300: "#e6d29b", 400: "#d8b868", 500: "#c9a24b", 600: "#a88333" },
      },
    },
  },
  plugins: [],
};
