/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#361272', // Persian Indigo
          accent: '#AF78FE',  // Heliotrope
          dark: '#1a0540',
          light: '#FCF8F7'    // Vista White
        },
        // Mapping legacy teal classes to new brand colors for instant global re-theme
        teal: {
          primary: '#361272',
          dark: '#1a0540',
          light: '#F3E8FF',
          50: '#FCF8F7',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          800: '#4c1d95',
          900: '#361272'
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
