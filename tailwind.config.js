/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0F1417',
          900: '#161D22',
          800: '#212B32',
          700: '#2E3A42',
          600: '#475661',
          500: '#647783',
          400: '#8B9BA5',
          300: '#B7C2C9',
          200: '#DCE3E7',
          100: '#EEF2F4',
          50: '#F7F9FA',
        },
        signal: {
          DEFAULT: '#2F6F5E',
          light: '#4C9382',
          dark: '#1F4E41',
        },
        amber: {
          DEFAULT: '#C77D2E',
        },
        ember: {
          DEFAULT: '#B4432F',
        },
      },
      borderRadius: {
        card: '0.625rem',
      },
      boxShadow: {
        panel: '0 1px 2px rgba(15, 20, 23, 0.06), 0 8px 24px -12px rgba(15, 20, 23, 0.12)',
      },
    },
  },
  plugins: [],
};
