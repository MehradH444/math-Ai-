import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
        math: ['KaTeX_Main', 'Times New Roman', 'serif'],
      },
      colors: {
        app: {
          bg: 'var(--bg-primary)',
          card: 'var(--bg-card)',
          text: 'var(--text-primary)',
          muted: 'var(--text-muted)',
          accent: 'var(--accent-primary)',
          border: 'var(--border-color)',
        },
      },
      boxShadow: {
        neon: '0 0 15px rgba(0, 245, 212, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
