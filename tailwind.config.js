/** @type {import('tailwindcss').Config} */
export default {
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        primary: '#FF7A00',
        theme: '#FF7A00',
        dark: {
          bg: '#0F0F10',
          text: '#A0A0A0',
        },
      },
    },
  },
};
