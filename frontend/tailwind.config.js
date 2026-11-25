/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#080808',
          surface: '#111111',
          elevated: '#161616',
          border: '#292929',
          muted: '#A0A0A0',
        },
        amberaccent: {
          DEFAULT: '#F59E0B',
          hover: '#D97706',
          light: '#FBBF24',
          deep: '#78350F',
        },
        copper: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Anton', 'Impact', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        script: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'amber-glow': '0 0 35px -8px rgba(245, 158, 11, 0.35)',
        'spotlight-card': '0 10px 40px -15px rgba(245, 158, 11, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'hero-float': 'heroFloat 6s ease-in-out infinite',
        'scroll-float': 'heroScrollFloat 2.4s ease-in-out infinite',
        'nav-slide': 'navSlideDown 0.5s ease-out forwards',
        'cursor-blink': 'cursorBlink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heroFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        heroScrollFloat: {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.65' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
        navSlideDown: {
          '0%': { opacity: '0', transform: 'translateY(-100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        cursorBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
