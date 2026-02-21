/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#faf5f4',
          100: '#f3e8e6',
          200: '#e8d4d0',
          300: '#d4b2ab',
          400: '#b8847a',
          500: '#a0685c',
          600: '#8b5348',
          700: '#7c3c2d',
          800: '#6a3328',
          900: '#592d24',
        },
        sage: {
          50: '#f0f7ee',
          100: '#e8f0e3',
          200: '#cde0c6',
          300: '#a8c99b',
          400: '#7dab6a',
          500: '#5d8f4a',
          600: '#497339',
          700: '#3c5c2f',
          800: '#334b28',
          900: '#2b3f24',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
