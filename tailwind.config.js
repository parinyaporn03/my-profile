/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      fontFamily: {
        Delius: ["Delius Swash Caps", "sans-serif"],
        Mona: ["Mona Sans"],
      },
    },
  },
  plugins: [],
};
