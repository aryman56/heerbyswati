/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        beige: '#F1E9DD',
        champagne: '#D8C3A5',
        gold: {
          DEFAULT: '#B08D57',
          dark: '#96754A',
          light: '#D8C3A5',
        },
        espresso: '#29231F',
        warmgrey: '#756B62',
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 48px -24px rgba(41, 35, 31, 0.22)',
        card: '0 16px 40px -20px rgba(41, 35, 31, 0.18)',
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
};
