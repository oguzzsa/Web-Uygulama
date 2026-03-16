// tailwind.config.cjs
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",         // root'taki HTML
    "./src/**/*.{js,jsx,ts,tsx}", // src altındaki tüm componentler
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
};