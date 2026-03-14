/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
        fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        podkova: ['Podkova', 'serif'],
        oregano: ['Oregano', 'cursive'],
        pompiere: ['Pompiere', 'cursive'],
        poetsen: ['Poetsen One', 'cursive'],
        poiret: ['Poiret One', 'cursive'],
        },
     
    },
  },
  plugins: [],
}
