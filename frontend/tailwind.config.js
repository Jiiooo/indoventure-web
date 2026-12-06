/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // diturunkan dari logo: biru laut tua dan cyan ombak
        ink: "#08304F",
        sea: "#0A67A8",
        sky: "#5BCDF0",
        mist: "#CFE4F2",
        tint: "#E3F2FB",
        paper: "#F3F8FB",
        line: "#D7E4EE",
        slate: "#48627A",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
