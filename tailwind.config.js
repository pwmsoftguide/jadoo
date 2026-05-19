/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        coral: '#DF6951',
        navy: '#181E4B',
        yellow: '#F1A501',
        'orange-light': '#FFF1DA',
        'gray-text': '#5E6282',
      },
      fontFamily: {
        volkhov: ['Volkhov', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
