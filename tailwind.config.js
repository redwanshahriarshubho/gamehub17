/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#f0fdfa',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          900: '#0a0a0a', // Dark base
        },
        green: {
          500: '#10b981',
          600: '#059669',
        }
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide': 'slide 0.5s ease-in-out',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px #14b8a6' },
          '50%': { boxShadow: '0 0 20px #14b8a6' },
        },
        slide: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      }
    },
  },
  plugins: [],
}