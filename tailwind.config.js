/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        garamond: ["Apple Garamond Light", "serif"],
      },
      colors: {
        cream: "#ded8c8",
      },
      height: {
        "800vh": "800vh",
      },
      width: {
        "180vw": "180vw",
      },
      fontSize: {
        "30vw": "30vw",
      },
      letterSpacing: {
        "tighter-custom": "-0.05em",
        "tight-custom": "-0.02em",
        "normal-custom": "-0.005em",
      },
    },
  },
  plugins: [],
};
