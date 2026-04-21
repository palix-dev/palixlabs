/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0A0E1A',
          elevated: '#0F1524',
          surface: '#141B2D',
          hover: '#1A2238',
        },
        border: {
          DEFAULT: '#1E2744',
          subtle: '#161D33',
          strong: '#2A3556',
        },
        text: {
          DEFAULT: '#F5F7FB',
          secondary: '#94A3B8',
          tertiary: '#64748B',
        },
        brand: {
          50:  '#F3F0FF',
          100: '#E9E3FF',
          200: '#D4C7FF',
          300: '#B39BFF',
          400: '#8E6BFF',
          500: '#7C3AFF',
          600: '#6821F5',
          700: '#5412D1',
          800: '#4310A6',
          900: '#2E0B70',
        },
        accent: {
          cyan: '#22D3EE',
          pink: '#EC4899',
          purple: '#A78BFA',
          green: '#10B981',
          amber: '#F59E0B',
          red: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': '11px',
      },
      borderRadius: {
        'xl': '14px',
        '2xl': '18px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
