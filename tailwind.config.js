/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      tb: "500px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {},
    fontFamily: {
      title: ["Oswald", "sans-serif"],
      desc: ["Roboto", "sans-serif"],
      pencil: ["Super Pencil", "system-ui"],
      title_blog: ["Poppins", "sans-serif"],
    },
  },
  plugins: [],
};
