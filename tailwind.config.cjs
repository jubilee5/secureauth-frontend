/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        brandFrom: "#f97316",
        brandMid: "#ef4444",
        brandTo: "#a855f7",
      },
    },
  },
  plugins: [],
};
