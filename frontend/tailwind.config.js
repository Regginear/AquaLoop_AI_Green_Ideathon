/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#e6f7ff',
          100: '#b3ecff',
          200: '#80e1ff',
          300: '#4dd5ff',
          400: '#1acaff',
          500: '#00b1e6',
          600: '#008bb4',
          700: '#006682',
          800: '#004050',
          900: '#001b1f',
        },
      },
      boxShadow: {
        glass: '0 20px 80px rgba(0,0,0,0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
