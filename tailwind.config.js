/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#4A1428',
          light: '#6A2440',
          dark: '#330B1B',
          deep: '#26070F',
        },
        gold: {
          DEFAULT: '#C9A45C',
          light: '#E3CB94',
          dark: '#8C6A2F', // accessible gold for small text on light backgrounds
        },
        cream: {
          DEFAULT: '#FFF9F1',
          dark: '#F7EDDF',
        },
        blush: '#F5E6E8',
        charcoal: '#292323',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(74, 20, 40, 0.25)',
        luxe: '0 30px 70px -30px rgba(74, 20, 40, 0.45)',
        gold: '0 12px 30px -12px rgba(201, 164, 92, 0.55)',
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      keyframes: {
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 24s linear infinite',
      },
    },
  },
  plugins: [],
};
