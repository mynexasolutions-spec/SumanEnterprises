import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0b2145',
        'navy-deep': '#07172f',
        navySoft: '#163765',
        orange: '#ff6b00',
        orangeLight: '#ff9b26',
        paper: '#f7f9fc',
        ink: '#0c1935',
        muted: '#63708a',
      },
      fontFamily: { sans: ['var(--font-manrope)', 'Arial', 'sans-serif'] },
      boxShadow: { soft: '0 22px 60px rgba(11, 33, 69, 0.10)' },
    },
  },
  plugins: [],
};

export default config;
