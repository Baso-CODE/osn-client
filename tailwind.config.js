/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
    fontFamily: {
      title: ["Oswald", "sans-serif"],
      desc: ["Roboto", "sans-serif"],
      pencil: ["Super Pencil", "system-ui"],
    },
  },
  plugins: [],
};
