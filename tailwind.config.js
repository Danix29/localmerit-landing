/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Breakpoints por defecto de Tailwind: sm 640, md 768, lg 1024, xl 1280 (según spec)
    extend: {
      colors: {
        navy: '#1F3A5F',
        gold: '#C9962C',
        goldLt: '#F0D080',
        accent: '#2E75B6',
        bg: '#F7F9FC',
        dark: '#0F1C2E',
        mid: '#4A5568',
        white: '#FFFFFF',
      },
      fontFamily: {
        display: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-6px)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
