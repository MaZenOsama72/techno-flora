import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123C2F',
          deep: '#0C2920',
          light: '#1B5644',
        },
        navy: {
          DEFAULT: '#102A43',
          deep: '#091B2C',
          light: '#1B3D5E',
        },
        solar: {
          DEFAULT: '#FFC928',
          hover: '#F5BA10',
        },
        orange: {
          warm: '#F28C28',
        },
        softwhite: '#F8FAF7',
        lightgreen: '#DDEBDD',
      },
      fontFamily: {
        display: ['"Outfit"', '"Cairo"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Tajawal"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(16, 42, 67, 0.12)',
        'soft-dark': '0 10px 35px -10px rgba(0, 0, 0, 0.45)',
        glow: '0 0 36px -8px rgba(255, 201, 40, 0.42)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
