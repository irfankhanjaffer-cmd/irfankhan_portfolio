/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        hero: '#999D9E',
        ink: '#1C1D20',
        'ink-muted': '#6E7075',
        paper: '#FFFFFF',
        surface: '#F1F1F1',
        cobalt: {
          DEFAULT: '#455CE9',
          hover: '#334BD3',
          soft: '#5E74F2',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"DM Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
