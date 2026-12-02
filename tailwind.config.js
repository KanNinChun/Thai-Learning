/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./course.html",
    "./updates.html",
    "./app.js",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Noto Sans TC",
          "Noto Sans Thai",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
