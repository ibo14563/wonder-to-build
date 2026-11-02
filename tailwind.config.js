/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.js'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#E6F7F1', 100: '#C9EEDF', 200: '#9FE1CB', 300: '#5DCAA5', 400: '#1D9E75',
          500: '#0F6E56', 600: '#0A5443', 700: '#085041', 800: '#04342C', 900: '#022420',
        },
        brand: '#0F6E56',
        ink: '#0B2A24',
        muted: '#4A615B',
        canvas: '#F6FAF8',
        spark: '#FFB020',
        coral: '#FF6B57',
        violet: '#7C5CFF',
        sky: '#2E90FA',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { clay: '28px' },
    },
  },
  plugins: [],
};
