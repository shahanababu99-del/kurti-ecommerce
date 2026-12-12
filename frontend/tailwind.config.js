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
          light: '#d25a68',
          DEFAULT: '#BA3242',
          dark: '#9a2835',
        },
        secondary: {
          light: '#fdf7f7',
          DEFAULT: '#FDF2F2',
          dark: '#f9e4e4',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
