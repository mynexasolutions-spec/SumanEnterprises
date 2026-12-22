import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#141414',
        'navy-deep': '#151515',
        navySoft: '#1c48c5',
        orange: '#1d4bc9',
        orangeLight: '#0e9d8e',
        paper: '#f7f5f1',
        ink: '#141414',
        muted: '#56616d',
      },
      fontSize: {
        xs: ['0.875rem', { lineHeight: '1.5' }],
        sm: ['0.9375rem', { lineHeight: '1.6' }],
      },
      fontFamily: { sans: ['var(--font-manrope)', 'Arial', 'sans-serif'] },
      boxShadow: { soft: '0 22px 60px rgba(11, 33, 69, 0.10)' },
    },
  },
  plugins: [],
};

export default config;
