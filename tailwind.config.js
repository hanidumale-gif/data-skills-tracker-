/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50: '#edfcf4',
          100: '#d3f8e3',
          200: '#aaf0cb',
          300: '#72e2aa',
          400: '#38cc83',
          500: '#16b065',
          600: '#0a8f50',
          700: '#097241',
          800: '#0b5b36',
          900: '#0a4b2d',
          950: '#042a19',
        },
        accent: {
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        }
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(22,176,101,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(22,176,101,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '40px 40px',
      }
    },
  },
  plugins: [],
}
