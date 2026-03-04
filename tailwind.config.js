/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  corePlugins: {
    preflight: false, // keep existing CSS reset intact
  },
  theme: {
    extend: {
      colors: {
        'salmon-pink': 'hsl(353, 100%, 78%)',
        'sandy-brown': 'hsl(29, 90%, 65%)',
        'ocean-green': 'hsl(152, 51%, 52%)',
        'eerie-black': 'hsl(0, 0%, 13%)',
        'cultured': 'hsl(0, 0%, 93%)',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      transitionProperty: {
        'width': 'width',
      },
    },
  },
  plugins: [],
}
