/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        win95: {
          teal: "#008080",
          gray: "#c0c0c0",
          dark: "#000000",
          blue: "#000080",
        },
        neon: {
          pink: "#ff2a6d",
          cyan: "#05d9e8",
          green: "#00ff84",
        }
      },
      boxShadow: {
        'win95-out': 'inset 1px 1px #fff, inset -1px -1px #000, inset 2px 2px #dfdfdf, inset -2px -2px #808080',
        'win95-in': 'inset 1px 1px #000, inset -1px -1px #fff, inset 2px 2px #808080, inset -2px -2px #dfdfdf',
      }
    },
  },
  plugins: [],
}