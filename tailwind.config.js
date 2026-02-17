/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nature: '#4F6F52', // Deep Sage Green
        earth: '#F2E8DE',   // <-- NEW: Warmer "Cardboard/Paper" Beige
        ocean: '#3A98B9',   // Calm Blue
        charcoal: '#2D3339', // Softer Black
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Add this for fancy headers if you like
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // Optional: helps with text formatting
  ],
}