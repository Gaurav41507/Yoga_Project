/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",                        // ENABLE DARK MODE
  content: ["./src/**/*.{js,jsx,ts,tsx}"],  // SCAN SRC FOR CLASSES
  theme: {
    extend: {
      fontFamily: {
         orbitron: ['Orbitron', 'sans-serif'],
         poppins: ['Poppins', 'sans-serif'], 
         shantell: ["'Shantell Sans'", "cursive"],
         inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};


