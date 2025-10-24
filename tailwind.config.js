/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          teal: '#00f5ff',
          purple: '#8b5cf6',
          cyan: '#06b6d4',
        },
        dark: {
          bg: '#0a0a0a',
          card: '#1a1a1a',
        }
      },
      animation: {
        'glow': 'glow 1.5s ease-in-out infinite alternate',
        'slide': 'slide 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 10px var(--neon-teal)' },
          '50%': { boxShadow: '0 0 30px var(--neon-teal), 0 0 40px var(--neon-teal)' },
        },
        slide: {
          '0%': { transform: 'translateX(100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      },
      fontFamily: {
        'urban': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}