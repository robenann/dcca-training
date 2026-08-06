/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9f6',
          100: '#d9f0e7',
          200: '#b3e1cf',
          300: '#82cbb1',
          400: '#4fa98d',
          500: '#2d8a71',
          600: '#1f6f5b',
          700: '#1a5949',
          800: '#17473c',
          900: '#153c33',
        },
      },
    },
  },
  plugins: [],
}
