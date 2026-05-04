/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#1A0F05', // Deep brown
          gold: '#C9A84C', // Gold
          cream: '#FBF6EE', // Cream
          maroon: '#6B1A1A' // Maroon
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
