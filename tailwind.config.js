/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF7A00',
        dark: {
          bg: '#0F0F10',
          text: '#A0A0A0',
        },
      },
    },
  },
  plugins: [],
};
