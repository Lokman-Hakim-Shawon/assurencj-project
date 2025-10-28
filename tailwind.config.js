/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary:'#31c173',
        secondary:'#224c35'
      }
    },
  },
  plugins: [
    require('daisyui'),
  ],
}

