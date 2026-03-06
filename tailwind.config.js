/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00FF9D',
          dark: '#059669',
        },
        earth: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8e2d9',
          300: '#d4ccbf',
          400: '#a89f8f',
          500: '#6b6358',
          600: '#5c564c',
          700: '#3d372e',
          800: '#2d2a26',
        },
        accent: '#00FF9D',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 255, 157, 0.3)',
        'glow-lg': '0 0 30px rgba(0, 255, 157, 0.4)',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
